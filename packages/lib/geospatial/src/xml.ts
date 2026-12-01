import { SaxesParser } from "saxes"

function parseXml(text: string, rootName: string): XMLDocument {
  const xml = document.implementation.createDocument(null, "")
  const parser = new SaxesParser({ xmlns: true })
  let parent: Element | null = null

  parser.on("opentag", (tag) => {
    const element = xml.createElementNS(tag.uri || null, tag.name)
    for (const attribute of Object.values(tag.attributes)) {
      element.setAttributeNS(
        attribute.uri || null,
        attribute.name,
        attribute.value
      )
    }
    const container = parent ?? xml
    container.appendChild(element)
    parent = element
  })
  parser.on("closetag", () => {
    parent = parent?.parentElement ?? null
  })
  parser.on("text", (text) => {
    parent?.appendChild(xml.createTextNode(text))
  })
  parser.on("cdata", (text) => {
    parent?.appendChild(xml.createCDATASection(text))
  })
  parser.on("error", () => {
    throw new Error("Invalid XML")
  })
  parser.write(text).close()

  if (xml.documentElement?.localName !== rootName)
    throw new Error("Invalid XML")
  return xml
}

const xmlEntities = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&apos;",
}

function xmlText(value: unknown) {
  const text = typeof value === "string" ? value : JSON.stringify(value)
  return Array.from(text, (char) => {
    const code = char.codePointAt(0)!
    return code === 9 ||
      code === 10 ||
      code === 13 ||
      (code >= 32 && code <= 0xd7ff) ||
      (code >= 0xe000 && code <= 0xfffd) ||
      code >= 0x10000
      ? char
      : "�"
  }).join("")
}

function escapeXml(value: unknown) {
  return xmlText(value).replace(
    /[&<>"']/g,
    (char) => xmlEntities[char as keyof typeof xmlEntities]
  )
}

export function xmlChildren(
  element: Element,
  name: string,
  namespace = element.namespaceURI
) {
  return Array.from(element.children).filter(
    (child) => child.localName === name && child.namespaceURI === namespace
  )
}

export { escapeXml, parseXml, xmlText }
