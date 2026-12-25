import { BlobReader, ZipReader, type FileEntry } from "@zip.js/zip.js"
import { readRelationships } from "@tool/word-document-cleaner/relationships"

export type Note = {
  author: string
  date: string
  comment: string
  quote: string
  reply: boolean
}
export type Result = Note[] | "limit" | "archiveLimit" | "failed"
const word = [
  "http://schemas.openxmlformats.org/wordprocessingml/2006/main",
  "http://purl.oclc.org/ooxml/wordprocessingml/main",
]
const w14 = "http://schemas.microsoft.com/office/word/2010/wordml"
const w15 = "http://schemas.microsoft.com/office/word/2012/wordml"
const mib = 1024 * 1024
const limit = Symbol()
const archiveLimit = Symbol()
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
function attr(el: Element, key: string) {
  return el.getAttributeNS(el.namespaceURI, key) ?? ""
}
type Ranges = Map<string, [number, number]>
function plain(root: Element, ranges?: Ranges) {
  // Record offsets once so overlapping selections do not duplicate work per run.
  let text = ""
  const starts = new Map<string, number>()
  const walker = root.ownerDocument.createTreeWalker(
    root,
    NodeFilter.SHOW_ELEMENT,
    {
      acceptNode(node) {
        const el = node as Element
        if (el.namespaceURI !== root.namespaceURI)
          return el.localName === "Fallback"
            ? NodeFilter.FILTER_REJECT
            : NodeFilter.FILTER_SKIP
        return el.localName === "pPr" ||
          el.localName === "del" ||
          el.localName === "moveFrom"
          ? NodeFilter.FILTER_REJECT
          : NodeFilter.FILTER_ACCEPT
      },
    }
  )
  let node: Node | null
  while ((node = walker.nextNode())) {
    const el = node as Element
    switch (el.localName) {
      case "p":
        if (text) text += "\n"
        break
      case "t":
        text += el.textContent
        break
      case "br":
      case "cr":
        text += "\n"
        break
      case "noBreakHyphen":
        text += "\u2011"
        break
      case "tab":
        text += "\t"
        break
      case "commentRangeStart":
        starts.set(attr(el, "id"), text.length)
        break
      case "commentRangeEnd": {
        const id = attr(el, "id"),
          start = starts.get(id)
        if (start !== undefined) ranges?.set(id, [start, text.length])
        break
      }
    }
  }
  return text
}
function collect(main: Element, comments: Element, extra?: Document): Note[] {
  if (
    comments.localName !== "comments" ||
    !word.includes(comments.namespaceURI!)
  )
    throw Error()
  const replies = new Set<string>()
  if (extra)
    for (const meta of extra.getElementsByTagNameNS(w15, "commentEx")) {
      if (attr(meta, "paraIdParent"))
        replies.add(attr(meta, "paraId").toUpperCase())
    }
  const ns = comments.namespaceURI
  const entries = comments.children
  if (entries.length > 10000) throw limit
  const ranges: Ranges = new Map()
  const body = plain(main, ranges)
  const notes: Note[] = []
  let remaining = 2000000
  for (const entry of entries) {
    if (entry.namespaceURI !== ns || entry.localName !== "comment") continue
    const comment = plain(entry).trim()
    if (!comment) continue
    const author = attr(entry, "author"),
      date = attr(entry, "date")
    const [start, end] = ranges.get(attr(entry, "id")) ?? [0, 0]
    remaining -= author.length + date.length + comment.length + end - start
    if (remaining < 0) throw limit
    const paragraphs = entry.getElementsByTagNameNS(ns, "p")
    const para = paragraphs[paragraphs.length - 1]?.getAttributeNS(
      w14,
      "paraId"
    )
    notes.push({
      author,
      date,
      comment,
      quote: body.slice(start, end).trim(),
      reply: !!para && replies.has(para.toUpperCase()),
    })
  }
  return notes
}
export async function extract(
  file: File,
  signal: AbortSignal
): Promise<Result> {
  if (file.size > 64 * mib) return "limit"
  if (!/\.docx$/i.test(file.name)) return "failed"
  const reader = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  try {
    const files = new Map<string, FileEntry>()
    for await (const entry of reader.getEntriesGenerator()) {
      signal.throwIfAborted()
      if (!entry.directory) files.set(entry.filename, entry)
      if (files.size > 10000) return "archiveLimit"
    }
    let budget = 16 * mib
    async function read(path: string) {
      const entry = files.get(path)
      if (!entry) throw Error()
      budget -= entry.uncompressedSize
      if (budget < 0) throw archiveLimit
      const data = await entry.arrayBuffer({ checkSignature: true, signal })
      return xml(new Uint8Array(data))
    }
    const root = readRelationships(await read("_rels/.rels"), "")
    const path = root.find((r) => r.name === "officeDocument")?.target
    if (!path) return "failed"
    const main = (await read(path)).documentElement
    if (main.localName !== "document" || !word.includes(main.namespaceURI!))
      return "failed"
    const rels = path.replace(/[^/]+$/, "_rels/$&.rels")
    if (!files.has(rels)) return []
    const links = readRelationships(await read(rels), path)
    const comments = links.find((r) => r.name === "comments")?.target
    if (!comments) return []
    const extra = links.find((r) => r.name === "commentsExtended")?.target
    return collect(
      main,
      (await read(comments)).documentElement,
      extra ? await read(extra) : undefined
    )
  } catch (error) {
    return error === archiveLimit
      ? "archiveLimit"
      : error === limit
        ? "limit"
        : "failed"
  } finally {
    await reader.close()
  }
}
