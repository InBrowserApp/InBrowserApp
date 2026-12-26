import { parseRange } from "@workspace/spreadsheet-export/range"
import {
  BlobReader,
  ZipReader,
  Uint8ArrayWriter,
  type FileEntry,
} from "@zip.js/zip.js"
import { SaxesParser, type SaxesTagNS } from "saxes"

export type Link = {
  sheet: string
  address: string
  target: string
  label: string
}
const MiB = 1024 ** 2
function limit(tooLarge: boolean) {
  if (tooLarge) throw new Error("resource")
}
function id(tag: SaxesTagNS) {
  return Object.values(tag.attributes).find((a) => a.local === "id")?.value
}
function decode(value: string) {
  return value.replace(/_x([0-9a-f]{4})_/gi, (_, hex: string) =>
    String.fromCharCode(parseInt(hex, 16))
  )
}
function literal(formula: string, saved: string) {
  const match =
    /^\s*(?:_xlfn\.)?HYPERLINK\s*\(\s*"((?:""|[^"])*)"\s*(?:,\s*(?:"((?:""|[^"])*)"|(\$?[a-z]{1,3}\$?\d+))\s*)?\)\s*$/i.exec(
      formula
    )
  if (!match) return
  const target = match[1]!.replaceAll('""', '"')
  return {
    target,
    label: match[3] ? saved : (match[2]?.replaceAll('""', '"') ?? target),
  }
}

export async function extract(file: File) {
  limit(file.size > 32 * MiB)
  const zip = new ZipReader(new BlobReader(file), { useWebWorkers: false })
  const files = new Map<string, FileEntry>()
  let remaining = 128 * MiB
  async function xml(
    path: string,
    open: (tag: SaxesTagNS) => void,
    close?: (tag: SaxesTagNS) => void,
    text?: (s: string) => void
  ) {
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
  async function relationships(part: string, kind: string) {
    const path = part.replace(/[^/]+$/, "_rels/$&.rels")
    const map = new Map<string, string>()
    if (files.has(path))
      await xml(path, ({ local, attributes: a }) => {
        if (
          local === "Relationship" &&
          a.Type?.value.endsWith("/" + kind) &&
          a.Id &&
          a.Target
        )
          map.set(a.Id.value, a.Target.value)
      })
    return map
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
      const path = new URL(
        target,
        "https://local/xl/workbook.xml"
      ).pathname.slice(1)
      sheets.set(path, decode(tag.attributes.name!.value))
    })
    if (!sheets.size) throw new Error("invalid")
    const strings: string[] = []
    if (files.has("xl/sharedStrings.xml")) {
      let value = "",
        inText = false,
        phonetic = false
      await xml(
        "xl/sharedStrings.xml",
        ({ local }) => {
          if (local === "rPh") phonetic = true
          if (local === "t" && !phonetic) inText = true
        },
        ({ local }) => {
          if (local === "rPh") phonetic = false
          if (local === "t") inText = false
          if (local === "si") {
            limit(strings.length >= 500000)
            strings.push(decode(value))
            value = ""
          }
        },
        (s) => {
          if (inText) value += s
        }
      )
    }
    const rows: Link[] = []
    let size = 0
    for (const [path, sheet] of sheets) {
      const targets = await relationships(path, "hyperlink")
      const labels = new Map<string, string>()
      const links: { row: number; column: number; link: Link }[] = []
      function add(address: string, target: string, label: string) {
        if (!target) return
        size += sheet.length + address.length + target.length + label.length
        limit(rows.length + links.length >= 100000 || size > 8000000)
        const { r, c } = parseRange(address)!.s
        links.push({
          row: r,
          column: c,
          link: { sheet, address, target, label },
        })
      }
      let address = "",
        type = "",
        value = "",
        formula = "",
        part = "",
        phonetic = false
      await xml(
        path,
        (tag) => {
          const a = tag.attributes
          if (tag.local === "c") {
            address = a.r?.value ?? ""
            type = a.t?.value ?? ""
            value = formula = ""
          } else if (tag.local === "hyperlink" && a.ref) {
            // Keep a range as one occurrence, even when it spans an entire column.
            const ref = a.ref.value
            const key = id(tag)
            const target = key ? targets.get(key) : ""
            if (target === undefined) return
            const location = a.location?.value
            const first = ref.split(":")[0]!.replaceAll("$", "")
            add(
              ref,
              target + (location ? "#" + location : ""),
              labels.get(first) ?? decode(a.display?.value ?? "")
            )
          } else if (tag.local === "rPh") phonetic = true
          else part = tag.local
        },
        ({ local }) => {
          part = ""
          if (local === "rPh") phonetic = false
          if (local !== "c" || !address) return
          const label =
            type === "s" && value
              ? (strings[Number(value)] ?? "")
              : decode(value)
          if (label) {
            limit(labels.size >= 500000)
            labels.set(address, label)
          }
          if (formula) {
            const link = literal(formula, label)
            if (link) add(address, link.target, link.label)
          }
          address = ""
        },
        (s) => {
          if (!address || phonetic) return
          if (part === "t" || part === "v") value += s
          if (part === "f") formula += s
        }
      )
      // Formula cells precede the hyperlink list in worksheet XML.
      links.sort((a, b) => a.row - b.row || a.column - b.column)
      for (const item of links) rows.push(item.link)
    }
    return rows
  } finally {
    await zip.close()
  }
}
