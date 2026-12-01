type XPathOutcome = (
  | { kind: "nodes"; value: string; count: number }
  | { kind: "string" | "number" | "boolean"; value: string }
  | { kind: "invalidXml" | "invalidXPath"; detail: string }
  | { kind: "invalidNamespaces"; line: number }
) & { defaultPrefix?: string }

const parserErrorNamespace =
  "http://www.mozilla.org/newlayout/xml/parsererror.xml"

const htmlNamespace = "http://www.w3.org/1999/xhtml"

function readBindings(
  input: string
): { line: number } | { bindings: Map<string, string> } {
  const bindings = new Map<string, string>()
  for (const [index, raw] of input.split("\n").entries()) {
    if (!raw.trim()) continue
    const separator = raw.indexOf("=")
    if (separator < 0) return { line: index + 1 }
    const prefix = raw.slice(0, separator).trim()
    const uri = raw.slice(separator + 1).trim()
    if (!prefix || !uri) return { line: index + 1 }
    bindings.set(prefix, uri)
  }
  return { bindings }
}

function getDefaultPrefix(root: Element, bindings: Map<string, string>) {
  const uri = root.lookupNamespaceURI(null)
  if (!uri) return undefined
  let candidate = "ns"
  for (
    let index = 2;
    bindings.has(candidate) || root.lookupNamespaceURI(candidate);
    index++
  ) {
    candidate = "ns" + index
  }
  bindings.set(candidate, uri)
  return candidate
}

function readParserError(document: Document) {
  const root = document.documentElement
  if (
    root.namespaceURI === parserErrorNamespace &&
    root.localName === "parsererror"
  ) {
    return root.textContent
  }
  // Chromium inserts a diagnostic block into the parsed document.
  for (const marker of document.getElementsByTagNameNS(
    htmlNamespace,
    "parsererror"
  )) {
    if (!marker.hasAttribute("style") || marker.children.length !== 3) continue
    const heading = marker.children[0]!
    const detail = marker.children[1]!
    const footer = marker.children[2]!
    if (
      heading.localName === "h3" &&
      detail.localName === "div" &&
      detail.hasAttribute("style") &&
      footer.localName === "h3"
    ) {
      return detail.textContent
    }
  }
  return null
}

function evaluateXPath(
  xml: string,
  expression: string,
  namespaces: string
): XPathOutcome {
  const document = new DOMParser().parseFromString(xml, "application/xml")
  const parserError = readParserError(document)
  if (parserError !== null) {
    return { kind: "invalidXml", detail: parserError.trim() }
  }

  const bindingResult = readBindings(namespaces)
  if ("line" in bindingResult)
    return { kind: "invalidNamespaces", line: bindingResult.line }
  const { bindings } = bindingResult
  const root = document.documentElement
  const defaultPrefix = getDefaultPrefix(root, bindings)
  const resolve = (prefix: string | null) => {
    if (!prefix) return null
    return bindings.get(prefix) ?? root.lookupNamespaceURI(prefix)
  }

  try {
    const result = document.evaluate(
      expression,
      document,
      resolve,
      XPathResult.ANY_TYPE,
      null
    )
    switch (result.resultType) {
      case XPathResult.STRING_TYPE:
        return { kind: "string", value: result.stringValue, defaultPrefix }
      case XPathResult.NUMBER_TYPE:
        return {
          kind: "number",
          value: String(result.numberValue),
          defaultPrefix,
        }
      case XPathResult.BOOLEAN_TYPE:
        return {
          kind: "boolean",
          value: String(result.booleanValue),
          defaultPrefix,
        }
      default: {
        const serializer = new XMLSerializer()
        const values: string[] = []
        for (
          let node = result.iterateNext();
          node;
          node = result.iterateNext()
        ) {
          switch (node.nodeType) {
            case Node.ATTRIBUTE_NODE:
            case Node.TEXT_NODE:
            case Node.CDATA_SECTION_NODE:
              values.push(node.nodeValue!)
              break
            default:
              values.push(serializer.serializeToString(node))
          }
        }
        return {
          kind: "nodes",
          value: values.join("\n"),
          count: values.length,
          defaultPrefix,
        }
      }
    }
  } catch (error) {
    return { kind: "invalidXPath", detail: String(error), defaultPrefix }
  }
}

export { evaluateXPath }
export type { XPathOutcome }
