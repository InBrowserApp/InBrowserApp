import { SaxesParser, type SaxesAttributeNS } from "saxes"
import { svgNamespace, xlinkNamespace } from "./sprite"

const xmlNamespace = "http://www.w3.org/XML/1998/namespace"
const omittedElements = new Set(["metadata", "foreignObject"])
const entities: Record<string, string> = {
  "&": "&amp;",
  '"': "&quot;",
  "<": "&lt;",
  ">": "&gt;",
  "\n": "&#10;",
  "\r": "&#13;",
  "\t": "&#9;",
}

function escapeMarkup(value: string) {
  return value.replace(/[&"<>\n\r\t]/g, (character) => entities[character]!)
}

function attributeName({ local, uri }: SaxesAttributeNS) {
  if (!uri) return local
  if (uri === xlinkNamespace) return `xlink:${local}`
  if (uri === xmlNamespace) return `xml:${local}`
  return null
}

function normalizeSvg(source: string) {
  const parser = new SaxesParser({
    xmlns: true,
    additionalNamespaces: { "": svgNamespace },
  })
  const output: string[] = []
  const stack: (string | null)[] = []

  parser.on("opentag", ({ local, uri, attributes }) => {
    const root = stack.length === 0
    if (
      stack.at(-1) === null ||
      uri !== svgNamespace ||
      omittedElements.has(local) ||
      (root && local !== "svg")
    ) {
      stack.push(null)
      return
    }

    stack.push(local)
    const start = root
      ? `<svg xmlns="${svgNamespace}" xmlns:xlink="${xlinkNamespace}"`
      : `<${local}`
    output.push(start)
    for (const attribute of Object.values(attributes)) {
      const name = attributeName(attribute)
      if (name) output.push(` ${name}="${escapeMarkup(attribute.value)}"`)
    }
    output.push(">")
  })
  parser.on("closetag", () => {
    const name = stack.pop()
    if (name) output.push(`</${name}>`)
  })

  function appendText(value: string) {
    if (stack.at(-1)) output.push(escapeMarkup(value))
  }
  parser.on("text", appendText)
  parser.on("cdata", appendText)
  parser.write(source).close()
  return output.join("")
}

export { normalizeSvg }
