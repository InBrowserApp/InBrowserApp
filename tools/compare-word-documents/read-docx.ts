import { DOMParser } from "@xmldom/xmldom"
import { unzipSync } from "fflate"

type XmlElement = NonNullable<
  ReturnType<DOMParser["parseFromString"]>["documentElement"]
>

const wordNamespaces = new Set([
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  "http://purl.oclc.org/ooxml/wordprocessingml/main",
])
const alternateNamespace =
  "http://schemas.openxmlformats.org/markup-compatibility/2006"
const ignore = new Set([
  "del",
  "moveFrom",
  "drawing",
  "pict",
  "object",
  "txbxContent",
])
const documentPart = "word/document.xml"

function isWord(node: XmlElement) {
  return wordNamespaces.has(node.namespaceURI ?? "")
}

function* walk(root: XmlElement, stopAt?: string) {
  const pending = [root]
  while (pending.length) {
    const element = pending.pop()!
    if (isWord(element)) {
      if (ignore.has(element.localName ?? "")) continue
      yield element
      if (element.localName === stopAt) continue
    } else if (element.namespaceURI !== alternateNamespace) {
      continue
    }

    if (element.localName === "AlternateContent") {
      // A choice and its fallback represent the same content.
      const first = element.firstChild
      let branch = first
      while (branch && branch.nodeType !== 1) branch = branch.nextSibling
      if (branch) pending.push(branch as XmlElement)
      continue
    }

    for (let child = element.lastChild; child; child = child.previousSibling) {
      if (child.nodeType === 1) pending.push(child as XmlElement)
    }
  }
}

function paragraphText(paragraph: XmlElement) {
  const parts: string[] = []
  for (const node of walk(paragraph)) {
    switch (node.localName) {
      case "t":
        parts.push(node.textContent ?? "")
        break
      case "tab":
        parts.push("\t")
        break
      case "br": {
        const kind = node.getAttributeNS(node.namespaceURI!, "type")
        if (kind === "page" || kind === "column") break
        parts.push("\n")
        break
      }
      case "cr":
        parts.push("\n")
        break
      case "noBreakHyphen":
        parts.push("‑")
        break
    }
  }
  return parts.join("")
}

function decode(bytes: Uint8Array) {
  if (bytes[0] === 0xff && bytes[1] === 0xfe)
    return new TextDecoder("utf-16le", { fatal: true }).decode(bytes)
  if (bytes[0] === 0xfe && bytes[1] === 0xff)
    return new TextDecoder("utf-16be", { fatal: true }).decode(bytes)
  return new TextDecoder("utf-8", { fatal: true }).decode(bytes)
}

export async function readDocx(file: File) {
  if (!/\.docx$/i.test(file.name)) throw new Error("Expected DOCX")
  const bytes = new Uint8Array(await file.arrayBuffer())
  const { [documentPart]: xml } = unzipSync(bytes, {
    filter: ({ name }) => name === documentPart,
  })
  if (!xml) throw new Error("Missing DOCX document part")

  const document = new DOMParser({
    onError: (_level, message) => {
      throw new Error(message)
    },
  }).parseFromString(decode(xml), "application/xml")
  const root = document.documentElement
  if (!root || root.localName !== "document" || !isWord(root))
    throw new Error("Invalid Word document")
  const body = root.getElementsByTagNameNS(root.namespaceURI!, "body").item(0)
  if (!body) throw new Error("Missing Word document body")

  const paragraphs: string[] = []
  for (const element of walk(body, "p")) {
    if (element.localName === "p") paragraphs.push(paragraphText(element))
  }
  return paragraphs.join("\n")
}
