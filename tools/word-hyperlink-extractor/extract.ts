import { BlobReader, ZipReader, type FileEntry } from "@zip.js/zip.js"
import { readRelationships } from "@tool/word-document-cleaner/relationships"

export type Link = {
  part: string
  paragraph: number
  target: string
  label: string
}
export type Result = Link[] | "limit" | "failed"
const word = [
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  "http://purl.oclc.org/ooxml/wordprocessingml/main",
]
const mib = 1024 * 1024
const limit = Symbol()
function xml(bytes: Uint8Array) {
  const encoding =
    bytes[0] === 255 && bytes[1] === 254
      ? "utf-16le"
      : bytes[0] === 254 && bytes[1] === 255
        ? "utf-16be"
        : "utf-8"
  const text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  if (text.includes("<!DOCTYPE")) throw Error()
  const doc = new DOMParser().parseFromString(text, "application/xml")
  if (doc.getElementsByTagNameNS("*", "parsererror").length) throw Error()
  return doc
}

const relNS = "http://schemas.openxmlformats.org/package/2006/relationships"
const ids = [
  "http://schemas.openxmlformats.org/officeDocument/2006/relationships",
  "http://purl.oclc.org/ooxml/officeDocument/relationships",
]
const parts = new Map([
  ["header", "hdr"],
  ["footer", "ftr"],
  ["footnotes", "footnotes"],
  ["endnotes", "endnotes"],
])

function collect(
  root: Element,
  rels: Document | undefined,
  part: string,
  add: (link: Link) => void
) {
  const targets = new Map<string, string>()
  if (rels)
    for (const r of rels.getElementsByTagNameNS(relNS, "Relationship")) {
      const id = r.getAttribute("Id"),
        target = r.getAttribute("Target")
      if (id && target && r.getAttribute("Type")?.endsWith("/hyperlink"))
        targets.set(id, target)
    }
  const ns = root.namespaceURI
  let number = 0
  function visit(el: Element, paragraph: number, link?: Link) {
    if (el.namespaceURI === ns) {
      switch (el.localName) {
        case "del":
        case "moveFrom":
        case "pPr":
          return
        case "p":
          paragraph = ++number
          break
        case "hyperlink": {
          const id = ids
            .map((uri) => el.getAttributeNS(uri, "id"))
            .find(Boolean)
          const bookmark = el.getAttributeNS(ns, "anchor")
          const destination = id ? targets.get(id) : undefined
          if (id && !destination) return
          // Word can split an external URL between the relationship and w:anchor.
          const target =
            bookmark && !destination?.includes("#")
              ? (destination ?? "") + "#" + bookmark
              : destination
          if (!target) return
          link = { target, label: "", part, paragraph }
          for (const child of el.children) visit(child, paragraph, link)
          add(link)
          return
        }
        case "t":
          if (link) link.label += el.textContent
          return
        case "tab":
        case "br":
        case "cr":
          if (link) link.label += " "
          return
      }
    } else if (
      el.localName === "Fallback" ||
      (el.localName === "conflictDel" &&
        el.namespaceURI ===
          "http://schemas.microsoft.com/office/word/2010/wordml")
    )
      return
    for (const child of el.children) visit(child, paragraph, link)
  }
  visit(root, 0)
}
export async function extract(
  file: File,
  signal: AbortSignal
): Promise<Result> {
  if (file.size > 32 * mib) return "limit"
  if (!/\.docx$/i.test(file.name)) return "failed"
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const files = new Map<string, FileEntry>()
    let entries = 0
    for await (const entry of reader.getEntriesGenerator()) {
      signal.throwIfAborted()
      if (++entries > 10000) return "limit"
      if (!entry.directory) files.set(entry.filename, entry)
    }
    let budget = 12 * mib
    async function read(path: string) {
      const entry = files.get(path)
      if (!entry) throw Error()
      budget -= entry.uncompressedSize
      if (budget < 0) throw limit
      const bytes = await entry.arrayBuffer({ signal, checkSignature: true })
      return xml(new Uint8Array(bytes))
    }
    const root = readRelationships(await read("_rels/.rels"), "")
    const main = root.find((r) => r.name === "officeDocument")?.target
    if (!main) return "failed"
    const queue = new Map([[main, "document"]])
    const links: Link[] = []
    let remaining = 2_000_000
    for (const [part, expected] of queue) {
      const node = (await read(part)).documentElement
      if (!word.includes(node.namespaceURI!) || node.localName !== expected)
        return "failed"
      const relPath = part.replace(/[^/]+$/, "_rels/$&.rels")
      const rels = files.has(relPath) ? await read(relPath) : undefined
      if (rels && part === main) {
        for (const r of readRelationships(rels, part)) {
          const kind = parts.get(r.name)
          if (kind && r.target) queue.set(r.target, kind)
        }
        if (queue.size > 256) return "limit"
      }
      collect(node, rels, part, (link) => {
        remaining -= link.part.length + link.target.length + link.label.length
        if (links.length >= 10000 || remaining < 0) throw limit
        links.push(link)
      })
    }
    return links
  } catch (error) {
    return error === limit ? "limit" : "failed"
  } finally {
    await reader.close()
  }
}
