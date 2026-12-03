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

export async function readXmlFile(file: Blob) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  const utf8 = new TextDecoder("utf-8", { fatal: true })
  const little =
    (bytes[0] === 0xff && bytes[1] === 0xfe) ||
    (bytes[0] === 0x3c && bytes[1] === 0)
  const big =
    (bytes[0] === 0xfe && bytes[1] === 0xff) ||
    (bytes[0] === 0 && bytes[1] === 0x3c)
  if (little || big) {
    return new TextDecoder(little ? "utf-16le" : "utf-16be", {
      fatal: true,
    }).decode(bytes)
  }
  if (String.fromCharCode(...bytes.subarray(0, 5)) === "<?xml") {
    const end = bytes.findIndex(
      (byte, index) => byte === 63 && bytes[index + 1] === 62
    )
    if (end !== -1) {
      const declaration = utf8.decode(bytes.subarray(0, end))
      const encoding = /^<\?xml\s[^?]*?\bencoding\s*=\s*(["'])([^"']+)\1/.exec(
        declaration
      )?.[2]
      if (encoding)
        return new TextDecoder(encoding, { fatal: true }).decode(bytes)
    }
  }
  return utf8.decode(bytes)
}
