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
  if (!root.lookupNamespaceURI(null)) return undefined
  let candidate = "ns"
  for (
    let index = 2;
    bindings.has(candidate) || root.lookupNamespaceURI(candidate);
    index++
  ) {
    candidate = "ns" + index
  }
  return candidate
}

function evaluateXPath(
  xml: string,
  expression: string,
  namespaces: string
): XPathOutcome {
  const document = new DOMParser().parseFromString(xml, "application/xml")
  const parserError =
    document.getElementsByTagNameNS(parserErrorNamespace, "parsererror")[0] ??
    Array.from(
      document.getElementsByTagNameNS(htmlNamespace, "parsererror")
    ).find((marker) => marker.querySelector("div[style]"))
  if (parserError) {
    const detail =
      parserError.querySelector("div")?.textContent ?? parserError.textContent!
    return { kind: "invalidXml", detail: detail.trim() }
  }

  const bindingResult = readBindings(namespaces)
  if ("line" in bindingResult)
    return { kind: "invalidNamespaces", line: bindingResult.line }
  const { bindings } = bindingResult
  const root = document.documentElement
  const defaultPrefix = getDefaultPrefix(root, bindings)
  const resolve = (prefix: string | null) => {
    if (!prefix) return null
    if (prefix === defaultPrefix) return root.lookupNamespaceURI(null)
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
          values.push(node.nodeValue ?? serializer.serializeToString(node))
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
