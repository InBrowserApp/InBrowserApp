import { BlobReader, ZipReader, type FileEntry } from "@zip.js/zip.js"
import { readRelationships } from "@tool/word-document-cleaner/relationships"

export type Change = {
  kind: "ins" | "del" | "moveFrom" | "moveTo"
  author: string
  date: string
  text: string
  part: string
  paragraph: number
}
export type Result = Change[] | "limit" | "failed"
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

const parts = new Map([
  ["header", "hdr"],
  ["footer", "ftr"],
  ["footnotes", "footnotes"],
  ["endnotes", "endnotes"],
])

function collect(root: Element, part: string, add: (change: Change) => void) {
  const ns = root.namespaceURI
  let number = 0
  function visit(el: Element, paragraph: number, current?: Change) {
    if (
      el.namespaceURI ===
      "http://schemas.openxmlformats.org/markup-compatibility/2006"
    ) {
      if (el.localName === "Fallback") return
      if (el.localName === "AlternateContent") {
        const branch = el.firstElementChild
        if (branch)
          for (const child of branch.children) visit(child, paragraph, current)
        return
      }
    }
    if (el.namespaceURI === ns) {
      const kind = el.localName
      switch (kind) {
        case "pPr":
        case "rPr":
        case "trPr":
        case "tcPr":
          return
        case "p":
          paragraph = ++number
          break
        case "ins":
        case "del":
        case "moveFrom":
        case "moveTo": {
          const change = {
            kind,
            part,
            paragraph,
            text: "",
            author: el.getAttributeNS(ns, "author") ?? "",
            date: el.getAttributeNS(ns, "date") ?? "",
          } satisfies Change
          for (const child of el.children) visit(child, paragraph, change)
          if (change.text) add(change)
          return
        }
        case "t":
        case "delText":
          if (current) current.text += el.textContent
          return
        case "noBreakHyphen":
          if (current) current.text += "\u2011"
          return
        case "ptab":
        case "tab":
          if (current) current.text += "\t"
          return
        case "br":
        case "cr":
          if (current) current.text += "\n"
          return
      }
    }
    for (const child of el.children) visit(child, paragraph, current)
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
    const changes: Change[] = []
    let remaining = 2_000_000
    for (const [part, expected] of queue) {
      const node = (await read(part)).documentElement
      if (!word.includes(node.namespaceURI!) || node.localName !== expected)
        return "failed"
      const relPath = part.replace(/[^/]+$/, "_rels/$&.rels")
      if (part === main && files.has(relPath)) {
        const rels = await read(relPath)
        for (const r of readRelationships(rels, part)) {
          const kind = parts.get(r.name)
          if (kind && r.target) queue.set(r.target, kind)
        }
        if (queue.size > 256) return "limit"
      }
      collect(node, part, (change) => {
        remaining -=
          part.length +
          change.author.length +
          change.date.length +
          change.text.length
        if (changes.length >= 10000 || remaining < 0) throw limit
        changes.push(change)
      })
    }
    return changes
  } catch (error) {
    return error === limit ? "limit" : "failed"
  } finally {
    await reader.close()
  }
}
