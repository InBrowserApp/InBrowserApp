import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"
import { openZipArchive } from "@workspace/archive/zip"
import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"

export type Result =
  | { error: "error" | "large" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }
export type Request = { files: File[]; repair: boolean }
const mib = 1024 * 1024
const decoder = new TextDecoder("utf-8", { fatal: true })

function text(value: unknown, repair = false) {
  if (typeof value !== "string") return ""
  if (!repair || !/[\x80-\xff]/.test(value) || /[\u0100-\uffff]/.test(value))
    return value
  try {
    const bytes = new Uint8Array(value.length)
    for (let i = 0; i < bytes.length; i++) bytes[i] = value.charCodeAt(i)
    return decoder.decode(bytes)
  } catch {
    return value
  }
}

function message(raw: Record<string, unknown> | null, repair: boolean) {
  const sender = text(raw?.sender_name, repair)
  const ms = raw?.timestamp_ms
  if (
    !sender.trim() ||
    typeof ms !== "number" ||
    !Number.isInteger(ms) ||
    ms < 0 ||
    ms > 8640000000000000
  )
    return
  const paths: string[] = []
  for (const key of ["photos", "videos", "audio_files", "files", "gifs"]) {
    const items = raw![key]
    if (Array.isArray(items))
      for (const item of items)
        if (typeof item?.uri === "string") paths.push(item.uri)
  }
  const extra = raw as {
    share?: { link?: unknown; share_text?: unknown }
    sticker?: { uri?: unknown }
  }
  const sticker = text(extra.sticker?.uri)
  if (sticker) paths.push(sticker)
  return [
    new Date(ms).toISOString(),
    sender,
    text(raw!.content, repair),
    text(extra.share?.share_text, repair),
    text(extra.share?.link),
    paths.join("\n"),
  ]
}

export async function convert({ files, repair }: Request): Promise<Result> {
  const first = files[0]
  const archive = files.length === 1 && /\.zip$/i.test(first!.name)
  if (
    !first ||
    (!archive && files.some((f) => !f.name.toLowerCase().endsWith(".json")))
  )
    return { error: "error" }
  if (first.size > 512 * mib) return { error: "large" }
  const zip = archive
    ? await openZipArchive(first, "archive", { checkCrc32: true })
    : undefined
  try {
    const sources = zip
      ? zip.entries
          .filter(
            (e) =>
              e.kind === "file" &&
              !e.path.startsWith("__MACOSX/") &&
              /(?:^|\/)message_\d+\.json$/i.test(e.path)
          )
          .map(({ path, size }) => ({
            path,
            size,
            read: () => zip.readEntry(path),
          }))
      : files.map((file) => ({
          path: file.name,
          size: file.size,
          read: () => file,
        }))
    if (zip && new Set(sources.map((s) => s.path)).size !== sources.length)
      return { error: "error" }
    if (
      sources.some((s) => s.size > 16 * mib) ||
      sources.reduce((sum, s) => sum + s.size, 0) > 128 * mib
    )
      return { error: "large" }
    const header = new Blob([
      "\uFEFFtimestamp_utc,conversation,sender,content,share_text,share_link,media_paths,source\r\n",
    ])
    const chunks = [header]
    const preview: string[][] = []
    const batch: string[][] = []
    let total = 0,
      skipped = 0,
      batchLength = 0,
      output = header.size
    function flush() {
      const rows = csvPreview(batch)
      for (const row of rows.preview.slice(0, 10 - preview.length))
        preview.push(row.slice(0, 4).map(previewCell))
      const chunk = new Blob([rows.csv, "\r\n"])
      chunks.push(chunk)
      output += chunk.size
      batchLength = 0
      batch.length = 0
    }
    sourcesLoop: for (const source of sources) {
      const blob = await source.read()
      const json = decoder.decode(await blob.arrayBuffer())
      if (exceedsJsonLimits(json, 1_000_000)) return { error: "large" }
      const data = JSON.parse(json)
      if (!Array.isArray(data?.messages)) return { error: "error" }
      if (data.messages.length + total + skipped > 250000)
        return { error: "large" }
      const chat = text(data.title, repair) || text(data.thread_path)
      const title = guardCsvDelimiters(chat),
        path = guardCsvDelimiters(source.path)
      for (const item of data.messages) {
        const row = message(item, repair)
        if (!row) {
          skipped++
          continue
        }
        const cells = row.map(guardCsvDelimiters)
        cells.splice(1, 0, title)
        cells.push(path)
        batch.push(cells)
        total++
        batchLength += cells.reduce((sum, c) => sum + c.length, 0)
        if (batch.length === 500 || batchLength >= mib) {
          flush()
          if (output > 128 * mib) break sourcesLoop
        }
      }
    }
    if (!total) return { error: "empty", skipped }
    if (batch.length) flush()
    if (output > 128 * mib) return { error: "large" }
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
