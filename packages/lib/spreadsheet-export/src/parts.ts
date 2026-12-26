import {
  BlobReader,
  ZipReader,
  Uint8ArrayWriter,
  type FileEntry,
} from "@zip.js/zip.js"
import { SaxesParser, type SaxesTagNS } from "saxes"

const MiB = 1024 ** 2
export function limit(tooLarge: boolean) {
  if (tooLarge) throw new Error("resource")
}
export function id(tag: SaxesTagNS) {
  return Object.values(tag.attributes).find((a) => a.local === "id")?.value
}
export function decode(value: string) {
  return value.replace(/_x([0-9a-f]{4})_/gi, (_, hex: string) =>
    String.fromCharCode(parseInt(hex, 16))
  )
}

type WorkbookParts = {
  sheets: Map<string, string>
  has: (path: string) => boolean
  xml: (
    path: string,
    open: (tag: SaxesTagNS) => void,
    close?: (tag: SaxesTagNS) => void,
    text?: (s: string) => void
  ) => Promise<void>
  relationships: (part: string, kind: string) => Promise<Map<string, string>>
}

export function partPath(part: string, target: string) {
  return new URL(target, "https://local/" + part).pathname.slice(1)
}

export async function withWorkbook<T>(
  file: File,
  read: (workbook: WorkbookParts) => Promise<T>
) {
  limit(file.size > 32 * MiB)
  const zip = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  const files = new Map<string, FileEntry>()
  let remaining = 128 * MiB
  const xml: WorkbookParts["xml"] = async (path, open, close, text) => {
    const entry = files.get(path)
    if (!entry) throw new Error("missing")
    remaining -= entry.uncompressedSize
    limit(remaining < 0)
    const bytes = await entry.getData(new Uint8ArrayWriter(), {
      checkSignature: true,
    })
    const parser = new SaxesParser({ xmlns: true })
    parser.on("doctype", () => {
      throw new Error("doctype")
    })
    parser.on("opentag", open)
    if (close) parser.on("closetag", close)
    if (text) {
      parser.on("text", text)
      parser.on("cdata", text)
    }
    const encoding =
      bytes[0] === 255 ? "utf-16le" : bytes[0] === 254 ? "utf-16be" : "utf-8"
    parser
      .write(new TextDecoder(encoding, { fatal: true }).decode(bytes))
      .close()
  }
  // A workbook or sheet can have several relevant relationship types.
  // Keep just the current part so each XML file is charged once.
  let lastPath = ""
  const targets = new Map<string, Map<string, string>>()
  async function relationships(part: string, kind: string) {
    const path = part.replace(/[^/]+$/, "_rels/$&.rels")
    if (path !== lastPath) {
      lastPath = path
      targets.clear()
      if (files.has(path))
        await xml(path, ({ local, attributes: a }) => {
          if (local !== "Relationship" || !a.Type || !a.Id || !a.Target) return
          const type = a.Type.value.split("/").pop()!
          const byId = targets.get(type) ?? new Map<string, string>()
          byId.set(a.Id.value, a.Target.value)
          targets.set(type, byId)
        })
    }
    return targets.get(kind) ?? new Map<string, string>()
  }
  try {
    for await (const entry of zip.getEntriesGenerator()) {
      if (entry.directory) continue
      limit(files.size >= 20000)
      if (entry.encrypted || files.has(entry.filename))
        throw new Error("invalid")
      files.set(entry.filename, entry)
    }
    const workbook = "xl/workbook.xml"
    if (!files.has("[Content_Types].xml")) throw new Error("invalid")
    const paths = await relationships(workbook, "worksheet")
    const sheets = new Map<string, string>()
    await xml(workbook, (tag) => {
      if (tag.local !== "sheet") return
      const target = paths.get(id(tag) ?? "")
      if (!target) return
      const path = partPath(workbook, target)
      sheets.set(path, decode(tag.attributes.name!.value))
    })
    if (!sheets.size) throw new Error("invalid")
    return await read({
      sheets,
      xml,
      relationships,
      has: (path) => files.has(path),
    })
  } finally {
    await zip.close()
  }
}
