const protocol = "urn:oasis:names:tc:SAML:2.0:protocol"
const assertion = "urn:oasis:names:tc:SAML:2.0:assertion"

type Field = Readonly<{ label: string; values: string[] }>
type Assertion = Readonly<{ fields: Field[]; confirmations: Field[][] }>
type Inspection =
  | {
      xml: string
      fields: Field[]
      assertions: Assertion[]
      encrypted: boolean
    }
  | { error: "invalidEncoding" | "invalidXml" | "wrongRoot" }

function children(
  element: Element | undefined,
  namespace: string,
  name: string
) {
  return Array.from(element?.children ?? []).filter(
    (child) => child.namespaceURI === namespace && child.localName === name
  )
}

function child(element: Element | undefined, namespace: string, name: string) {
  return children(element, namespace, name)[0]
}

function text(element: Element | undefined) {
  return element?.textContent?.trim()
}

function field(label: string, ...values: (string | null | undefined)[]): Field {
  return {
    label,
    values: values.filter((value): value is string => Boolean(value)),
  }
}

function attributes(element: Element | undefined, ...names: string[]) {
  return names.map((name) => field(name, element?.getAttribute(name)))
}

function decodeXml(input: string) {
  if (input.startsWith("<")) return input

  const form = new URLSearchParams(input)
  const payload = form.get("SAMLResponse") ?? decodeURIComponent(input)
  const binary = atob(payload)
  return new TextDecoder("utf-8", { fatal: true }).decode(
    Uint8Array.from(binary, (char) => char.charCodeAt(0))
  )
}

function readAssertion(element: Element): Assertion {
  const conditions = child(element, assertion, "Conditions")
  const restrictions = children(conditions, assertion, "AudienceRestriction")
  const audiences = restrictions.map((restriction, index) =>
    field(
      restrictions.length === 1
        ? "Audience"
        : `AudienceRestriction ${index + 1}`,
      ...children(restriction, assertion, "Audience").map(text)
    )
  )
  const subject = child(element, assertion, "Subject")
  const confirmations = children(subject, assertion, "SubjectConfirmation").map(
    (confirmation) => [
      ...attributes(confirmation, "Method"),
      ...attributes(
        child(confirmation, assertion, "SubjectConfirmationData"),
        "Recipient",
        "InResponseTo",
        "NotBefore",
        "NotOnOrAfter"
      ),
    ]
  )

  return {
    fields: [
      field("Issuer", text(child(element, assertion, "Issuer"))),
      ...audiences,
      ...attributes(conditions, "NotBefore", "NotOnOrAfter"),
    ],
    confirmations,
  }
}

function readStatusCodes(status: Element | undefined) {
  const codes: (string | null)[] = []
  for (
    let code = child(status, protocol, "StatusCode");
    code;
    code = child(code, protocol, "StatusCode")
  ) {
    codes.push(code.getAttribute("Value"))
  }
  return codes
}

function inspectInput(input: string): Inspection {
  let xml: string
  try {
    xml = decodeXml(input)
  } catch {
    return { error: "invalidEncoding" }
  }

  const document = new DOMParser().parseFromString(xml, "application/xml")
  if (
    document.getElementsByTagNameNS(
      "http://www.mozilla.org/newlayout/xml/parsererror.xml",
      "parsererror"
    ).length ||
    document.getElementsByTagNameNS(
      "http://www.w3.org/1999/xhtml",
      "parsererror"
    ).length
  ) {
    return { error: "invalidXml" }
  }

  const response = document.documentElement
  if (
    response?.namespaceURI !== protocol ||
    response.localName !== "Response"
  ) {
    return { error: "wrongRoot" }
  }

  const status = child(response, protocol, "Status")
  return {
    xml,
    fields: [
      field("StatusCode", ...readStatusCodes(status)),
      field("StatusMessage", text(child(status, protocol, "StatusMessage"))),
      field("Issuer", text(child(response, assertion, "Issuer"))),
      ...attributes(
        response,
        "Destination",
        "InResponseTo",
        "IssueInstant",
        "ID"
      ),
    ],
    assertions: children(response, assertion, "Assertion").map(readAssertion),
    encrypted: children(response, assertion, "EncryptedAssertion").length > 0,
  }
}

function inspectResponse(input: string): Inspection {
  const source = input.trim()
  const result = inspectInput(source)
  if (
    !("error" in result) ||
    source.startsWith("<") ||
    !source.includes("+") ||
    !new URLSearchParams(source).has("SAMLResponse")
  ) {
    return result
  }

  // DevTools can copy a decoded form field containing literal Base64 plus signs.
  const literalPlus = inspectInput(source.replaceAll("+", "%2B"))
  return "error" in literalPlus ? result : literalPlus
}

export { inspectResponse }
export type { Field, Inspection }
