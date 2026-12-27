import { csvPreview, guardCsvDelimiters } from "@workspace/record-csv/preview"

const headers = [
  "title",
  "location",
  "group",
  "duration_seconds",
  "tvg-id",
  "tvg-name",
  "tvg-logo",
]
const limit = 10 * 1024 * 1024
export type Result =
  | { error: "invalid"; line: number }
  | { error: "empty" | "large" | "hls" | "error" }
  | { total: number; preview: string[][]; file: Blob; protected: boolean }

function metadata(line: string) {
  const attributes = new Map<string, string>()
  const prefix = /^#EXTINF:\s*([+-]?\d+(?:\.\d+)?)?/i.exec(line)!
  const duration = prefix[1] ?? ""
  // The first comma outside double-quoted attributes starts the display title.
  const token = /\s*(?:,|([^\s=,"]+)\s*=\s*(?:"([^"]*)"|([^\s,"]+)))/y
  token.lastIndex = prefix[0].length
  while (true) {
    const match = token.exec(line)
    if (!match) return
    if (!match[1])
      return {
        title: line.slice(token.lastIndex).trim(),
        duration: duration.startsWith("-") ? "" : duration.replace(/^\+/, ""),
        attributes,
      }
    attributes.set(match[1].toLowerCase(), match[2] ?? match[3]!)
  }
}

export async function convert(file: File): Promise<Result> {
  if (file.size > limit) return { error: "large" }
  let text
  try {
    text = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return { error: "error" }
  }
  if (text.includes("\0")) return { error: "error" }
  if (/^[^\S\r\n]*#EXT-X-/im.test(text)) return { error: "hls" }
  const rows = [headers]
  let group = "",
    pending: ReturnType<typeof metadata>,
    start = 0,
    size = 0,
    lineNumber = 0
  for (const [raw] of text.matchAll(/[^\r\n]*(?:\r\n?|\n|$)/g)) {
    lineNumber++
    const line = raw.trim()
    if (!line) continue
    if (line.length > 65536) return { error: "large" }
    if (/^#EXTINF:/i.test(line)) {
      if (pending) return { error: "invalid", line: start }
      pending = metadata(line)
      if (!pending) return { error: "invalid", line: lineNumber }
      start = lineNumber
      if (pending.attributes.has("group-title")) group = ""
      continue
    }
    if (/^#EXTGRP(?::|$)/i.test(line)) group = line.slice(8).trim()
    if (line.startsWith("#")) continue
    const attrs = pending?.attributes
    const row = [
      pending?.title ?? "",
      line,
      attrs?.get("group-title") ?? group,
      pending?.duration ?? "",
      attrs?.get("tvg-id") ?? "",
      attrs?.get("tvg-name") ?? "",
      attrs?.get("tvg-logo") ?? "",
    ]
    // A persistent group can be repeated across thousands of short entries.
    for (const cell of row) size += cell.length
    if (size > 2 * limit || rows.length > 100000) return { error: "large" }
    rows.push(row)
    pending = undefined
  }
  if (pending) return { error: "invalid", line: start }
  if (rows.length === 1) return { error: "empty" }
  let guarded = false
  for (const row of rows) {
    row.forEach((value, i) => {
      row[i] = guardCsvDelimiters(value)
      if (row[i] !== value) guarded = true
    })
  }
  const data = csvPreview(rows)
  return {
    total: rows.length - 1,
    protected: guarded || data.protected,
    preview: rows.slice(1, 11).map((row) => row.slice(0, 4)),
    file: new Blob(["\ufeff", data.csv, "\r\n"], {
      type: "text/csv;charset=utf-8",
    }),
  }
}
