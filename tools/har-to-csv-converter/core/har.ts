import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Result =
  | { error: "invalid" | "empty" | "large" | "error" }
  | { total: number; columns: number; preview: string[][]; file: Blob }

const phases = ["blocked", "dns", "connect", "ssl", "send", "wait", "receive"]
const headers = [
  "request_index",
  "started_at",
  "method",
  "host",
  "path",
  "status",
  "duration_ms",
  "mime_type",
  "transfer_bytes",
  "body_bytes",
  "content_bytes",
  ...phases.map((phase) => phase + "_ms"),
]
function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {}
}
function measure(value: unknown) {
  return typeof value === "number" && Number.isFinite(value) && value >= 0
    ? value
    : ""
}
function text(value: unknown) {
  return typeof value === "string" ? guardCsvDelimiters(value) : ""
}
function previewCell(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}
function address(raw: string) {
  // Never fall back to the original URL. It can contain credentials or inline data.
  try {
    const url = new URL(raw)
    if (url.protocol === "http:" || url.protocol === "https:")
      return [url.host, url.pathname] as const
  } catch {
    // Some exports contain placeholders in place of URLs.
  }
  return ["", ""] as const
}
export async function convert(file: File): Promise<Result> {
  if (file.size > 20 * 1024 * 1024) return { error: "large" }
  let source
  try {
    source = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return { error: "error" }
  }
  let entries: unknown
  try {
    entries = record(record(JSON.parse(source)).log).entries
  } catch {
    return { error: "invalid" }
  }
  if (!Array.isArray(entries)) return { error: "invalid" }
  if (!entries.length) return { error: "empty" }
  if (entries.length > 20000) return { error: "large" }
  const rows: (string | number)[][] = []
  const preview: string[][] = []
  for (const entry of entries) {
    const e = record(entry)
    const { method, url } = record(e.request)
    if (
      typeof method !== "string" ||
      !method.trim() ||
      typeof url !== "string" ||
      !url.trim()
    )
      return { error: "invalid" }
    const response = record(e.response)
    const content = record(response.content)
    const timings = record(e.timings)
    const [host, path] = address(url)
    const status = measure(response.status)
    const duration = measure(e.time)
    rows.push([
      rows.length + 1,
      text(e.startedDateTime),
      text(method),
      text(host),
      text(path),
      status,
      duration,
      text(content.mimeType),
      measure(response._transferSize),
      measure(response.bodySize),
      measure(content.size),
      ...phases.map((phase) => measure(timings[phase])),
    ])
    if (preview.length < 10)
      preview.push(
        [method, host + path, String(status), String(duration)].map(previewCell)
      )
  }
  const csv = writeCsv(
    headers,
    rows,
    /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
  )
  return {
    total: rows.length,
    columns: headers.length,
    preview,
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
