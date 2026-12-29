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
      // Discord localizes the parent folder. Verify an unfamiliar root by
      // the channel metadata alongside messages.json without reading it.
      const channelFiles = new Set(
        zip.entries
          .filter((e) => e.kind === "file" && e.path.endsWith("/channel.json"))
          .map((e) => e.path)
      )
      const seen = new Set<string>()
      for (const { path, kind, size } of zip.entries) {
        if (kind !== "file" || path.startsWith("__MACOSX/")) continue
        const match =
          /^(?:(?:[^/]+\/)?([^/]+)\/)?c?(\d{1,20})\/messages\.json$/i.exec(path)
        if (!match) continue
        const folder = match[1]
        const channel = match[2]!
        if (
          folder &&
          folder.toLowerCase() !== "messages" &&
          !channelFiles.has(path.replace(/messages\.json$/i, "channel.json"))
        )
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
    function flush() {
      const rows = csvPreview(batch)
      if (!preview.length)
        for (const row of rows.preview)
          preview.push(row.slice(2).map(previewCell))
      chunks.push(new Blob([rows.csv, "\r\n"]))
      batch.length = 0
    }
    let total = 0,
      skipped = 0
    const decoder = new TextDecoder("utf-8", { fatal: true })
    for (const source of sources) {
      const blob = await source.read()
      const rows = parse(decoder.decode(await blob.arrayBuffer()))
      if (!Array.isArray(rows)) return { error: "error" }
      if (total + skipped + rows.length > 500000) return { error: "large" }
      for (const value of rows) {
        const row = message(value, source.channel)
        if (!row) {
          skipped++
          continue
        }
        total++
        batch.push(row)
        if (batch.length === 1000) flush()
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
