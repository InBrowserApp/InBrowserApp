import { DOMParser } from "@xmldom/xmldom"
import {
  Uint8ArrayReader,
  ZipReader,
  Uint8ArrayWriter,
  type FileEntry,
} from "@zip.js/zip.js"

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
  "pPr",
  "rPr",
])
const documentPart = "word/document.xml"
const relationshipsPart = "_rels/.rels"
const relationshipNamespace =
  "http://schemas.openxmlformats.org/package/2006/relationships"
const officeDocumentRelationships = new Set([
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument",
  "http://purl.oclc.org/ooxml/officeDocument/relationships/officeDocument",
])

function isWord(node: XmlElement) {
  return wordNamespaces.has(node.namespaceURI ?? "")
}

function wordChild(element: XmlElement | undefined, tag: string) {
  for (let child = element?.firstChild; child; child = child.nextSibling) {
    if (child.nodeType !== 1) continue
    const node = child as XmlElement
    if (node.localName === tag && isWord(node)) return node
  }
  return undefined
}

function wasDeleted(element: XmlElement) {
  const tag = element.localName ?? ""
  if (tag === "tr") return Boolean(wordChild(wordChild(element, "trPr"), "del"))
  if (tag === "tc")
    return Boolean(wordChild(wordChild(element, "tcPr"), "cellDel"))
  return ignore.has(tag)
}

function* walk(root: XmlElement, stopAt?: string) {
  const pending = [root]
  while (pending.length) {
    const element = pending.pop()!
    if (isWord(element)) {
      if (wasDeleted(element)) continue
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

type Mode = "compare" | "text"

function paragraphText(paragraph: XmlElement, mode: Mode) {
  const parts: string[] = []
  // Plain text needs the ruby base without a second, phonetic reading.
  for (const node of walk(paragraph, mode === "text" ? "rt" : undefined)) {
    switch (node.localName) {
      case "t":
        parts.push(node.textContent ?? "")
        break
      case "ptab":
      case "tab":
        parts.push("\t")
        break
      case "br": {
        const kind = node.getAttributeNS(node.namespaceURI!, "type")
        // Ignore layout changes for comparisons, but keep words separated in TXT.
        if (mode === "compare" && (kind === "page" || kind === "column")) break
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

function parseXml(bytes: Uint8Array) {
  const source = decode(bytes)
  if (source.includes("<!DOCTYPE")) throw new Error("Invalid document type")
  return new DOMParser({
    onError: (_level, message) => {
      throw new Error(message)
    },
  }).parseFromString(source, "application/xml")
}

function mainPart(relationships: Uint8Array) {
  const root = parseXml(relationships)
  const relation = Array.from(
    root.getElementsByTagNameNS(relationshipNamespace, "Relationship")
  ).find((entry) =>
    officeDocumentRelationships.has(entry.getAttribute("Type") ?? "")
  )
  const target = relation?.getAttribute("Target")
  if (!target || relation?.getAttribute("TargetMode") === "External")
    throw new Error("Missing internal document relationship")

  const archive = "https://office-package.invalid"
  const part = new URL(target, archive)
  if (part.origin !== archive || part.search || part.hash)
    throw new Error("Invalid internal document path")
  return part.pathname.slice(1)
}

const mib = 1024 * 1024

// Read only the relationships and the document body, checking both ZIP checksums.
async function readDocument(bytes: Uint8Array, mode: Mode) {
  const zip = new ZipReader(new Uint8ArrayReader(bytes), {
    useWebWorkers: false,
  })
  const entries = new Map<string, FileEntry>()
  async function readPart(path: string) {
    const entry = entries.get(path)
    if (!entry) return
    if (mode === "text" && entry.uncompressedSize > 16 * mib)
      throw new Error("resource")
    return entry.getData(new Uint8ArrayWriter(), { checkSignature: true })
  }
  try {
    let count = 0
    for await (const entry of zip.getEntriesGenerator()) {
      if (mode === "text" && ++count > 10000) throw new Error("resource")
      if (entry.directory) continue
      if (entries.has(entry.filename)) throw new Error("invalid")
      entries.set(entry.filename, entry)
    }
    const relationships = await readPart(relationshipsPart)
    return await readPart(
      relationships ? mainPart(relationships) : documentPart
    )
  } finally {
    await zip.close()
  }
}

export async function readDocx(file: File, mode: Mode) {
  if (mode === "text" && file.size > 64 * mib) throw new Error("resource")
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (
    [0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1].every(
      (b, i) => bytes[i] === b
    )
  )
    throw new Error("protected")
  const xml = await readDocument(bytes, mode)
  if (!xml) throw new Error("Missing DOCX document part")

  const document = parseXml(xml)
  const root = document.documentElement
  if (!root || root.localName !== "document" || !isWord(root))
    throw new Error("Invalid Word document")
  const body = root.getElementsByTagNameNS(root.namespaceURI!, "body").item(0)
  if (!body) throw new Error("Missing Word document body")

  const text: string[] = []
  let separator = ""
  for (const element of walk(body, "p")) {
    if (element.localName !== "p") continue
    text.push(separator, paragraphText(element, mode))
    const markProperties = wordChild(wordChild(element, "pPr"), "rPr")
    separator =
      wordChild(markProperties, "del") || wordChild(markProperties, "moveFrom")
        ? ""
        : "\n"
  }
  return text.join("")
}
