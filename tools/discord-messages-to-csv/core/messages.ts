import { isLosslessNumber, parse } from "lossless-json"
import { openZipArchive } from "@workspace/archive/zip"
import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"

export type Result =
  | { error: "large" | "error" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }

function message(value: unknown, channel: string) {
  if (!value || typeof value !== "object") return
  const { ID, Timestamp, Contents, Attachments } = value as Record<
    string,
    unknown
  >
  const id = isLosslessNumber(ID) ? ID.toString() : ID
  if (
    typeof id !== "string" ||
    !/^\d{1,20}$/.test(id) ||
    typeof Timestamp !== "string" ||
    !Timestamp.trim() ||
    typeof Contents !== "string" ||
    (Attachments != null && typeof Attachments !== "string")
  )
    return
  return [channel, id, Timestamp, Contents, Attachments ?? ""].map(
    guardCsvDelimiters
  )
}

// Discord exports a flat array of objects. Include nested arrays in the
// allocation budget so malformed input cannot hide millions of values.
function exceedsLimit(text: string, remaining: number) {
  // Each additional item needs at least a comma and one character.
  if (text.length <= 2 * remaining) return false
  const stack: string[] = []
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (quoted && c === "\\") i++
    else if (c === '"') quoted = !quoted
    else if (!quoted) {
      if (c === "[" || c === "{") {
        if (stack.length >= 64) return true
        stack.push(c)
      }
      if (c === "]" || c === "}") stack.pop()
      if (c === "," && stack.at(-1) === "[" && --remaining <= 0) return true
    }
  }
  return false
}

const mib = 1024 * 1024
export async function convert(files: File[]): Promise<Result> {
  const file = files[0]!
  if (files.length !== 1 || !/\.(json|zip)$/i.test(file.name))
    return { error: "error" }
  if (file.size > 512 * mib) return { error: "large" }
  const zip = /\.zip$/i.test(file.name)
    ? await openZipArchive(file, "archive", { checkCrc32: true })
    : undefined
  try {
    const sources = []
    if (zip) {
      // The parent folder is localized. Recognize the root once, even if
      // some channels lack metadata. Never open channel.json itself.
      const entries = zip.entries.filter(
        (e) => e.kind === "file" && !e.path.startsWith("__MACOSX/")
      )
      const roots = new Set<string>()
      for (const { path } of entries) {
        const root = /^((?:[^/]+\/)?[^/]+)\/c?\d{1,20}\/channel\.json$/i.exec(
          path
        )?.[1]
        if (root) roots.add(root)
      }
      const seen = new Set<string>()
      for (const { path, size } of entries) {
        const match =
          /^(?:((?:[^/]+\/)?[^/]+)\/)?c?(\d{1,20})\/messages\.json$/i.exec(path)
        if (!match) continue
        const folder = match[1]
        const channel = match[2]!
        if (folder && !/(?:^|\/)messages$/i.test(folder) && !roots.has(folder))
          continue
        if (seen.has(channel)) return { error: "error" }
        seen.add(channel)
        sources.push({ channel, size, read: () => zip.readEntry(path) })
      }
    } else sources.push({ channel: "", size: file.size, read: () => file })
    if (
      sources.some((s) => s.size > 32 * mib) ||
      sources.reduce((sum, s) => sum + s.size, 0) > 512 * mib
    )
      return { error: "large" }

    const chunks: BlobPart[] = [
      "\uFEFFchannel_id,message_id,timestamp,contents,attachments\r\n",
    ]
    const preview: string[][] = []
    const batch: string[][] = []
    let batchLength = 0
    function flush() {
      const rows = csvPreview(batch)
      for (const row of rows.preview.slice(0, 10 - preview.length))
        preview.push(row.slice(2).map(previewCell))
      chunks.push(new Blob([rows.csv, "\r\n"]))
      batch.length = 0
      batchLength = 0
    }
    let total = 0,
      skipped = 0
    const decoder = new TextDecoder("utf-8", { fatal: true })
    for (const source of sources) {
      const blob = await source.read()
      const text = decoder.decode(await blob.arrayBuffer())
      const remaining = 500000 - total - skipped
      if (exceedsLimit(text, remaining)) return { error: "large" }
      const rows = parse(text)
      if (!Array.isArray(rows)) return { error: "error" }
      if (rows.length > remaining) return { error: "large" }
      for (const value of rows) {
        const row = message(value, source.channel)
        if (!row) {
          skipped++
          continue
        }
        total++
        batch.push(row)
        for (const cell of row) batchLength += cell.length
        if (batch.length === 1000 || batchLength >= mib) flush()
      }
    }
    if (!total) return { error: "empty", skipped }
    if (batch.length) flush()
    return {
      total,
      skipped,
      preview,
      file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
    }
  } finally {
    await zip?.dispose()
  }
}
