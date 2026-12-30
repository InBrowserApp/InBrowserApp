import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"
import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"

export type Result =
  | { error: "error" | "large" }
  | { error: "empty"; skipped: number }
  | { total: number; skipped: number; preview: string[][]; file: Blob }

const header = [
  "Time (UTC)",
  "Text",
  "Likes",
  "Reposts",
  "Post ID",
  "Post URL",
  "Language",
  "Reply to post ID",
  "Reply to username",
  "Hashtags",
  "Expanded URLs",
  "Created at (original)",
]
const text = (v: unknown) => (typeof v === "string" ? v : "")
function digits(v: unknown) {
  if (typeof v === "number" && Number.isSafeInteger(v) && v >= 0)
    return String(v)
  return typeof v === "string" && /^\d{1,20}$/.test(v) ? v : ""
}
const months = "Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec".split(" ")
function utc(raw: string) {
  // Convert the archive's English month and numeric offset to an ISO timestamp.
  const match =
    /^\w{3} (\w{3}) (\d{2}) (\d{2}:\d{2}:\d{2}) ([+-]\d\d)(\d\d) (\d{4})$/.exec(
      raw
    )
  if (!match) return ""
  const [, month, day, time, hours, minutes, year] = match
  const n = months.indexOf(month!) + 1
  const local = `${year}-${String(n).padStart(2, "0")}-${day}T${time}`
  // Date.parse normalizes impossible days and 24:00 into the following day.
  if (new Date(local + "Z").getUTCDate() !== Number(day)) return ""
  const value = Date.parse(`${local}${hours}:${minutes}`)
  return Number.isFinite(value) ? new Date(value).toISOString() : ""
}
function entries(list: unknown, key: string) {
  return Array.isArray(list)
    ? list
        .map((x) => text(x?.[key]))
        .filter(Boolean)
        .join("; ")
    : ""
}

const mib = 1024 * 1024
export async function convert(
  files: File[],
  maxOutputBytes = 128 * mib
): Promise<Result> {
  if (
    !files.length ||
    files.some((f) => !/^tweets?(?:-part\d+)?\.js$/i.test(f.name))
  )
    return { error: "error" }
  if (files.reduce((n, f) => n + f.size, 0) > 128 * mib)
    return { error: "large" }
  const first = new Blob(["\uFEFF", header.join(","), "\r\n"])
  const chunks = [first]
  const preview: string[][] = []
  const batch: string[][] = []
  let total = 0,
    skipped = 0,
    batchLength = 0,
    output = first.size
  function flush() {
    const data = csvPreview(batch)
    for (const row of data.preview.slice(0, 10 - preview.length))
      preview.push(row.slice(0, 4).map(previewCell))
    const chunk = new Blob([data.csv, "\r\n"])
    chunks.push(chunk)
    output += chunk.size
    batch.length = 0
    batchLength = 0
  }
  for (const file of files) {
    const raw = new TextDecoder("utf-8", { fatal: true })
      .decode(await file.arrayBuffer())
      .trim()
    const prefix = /^window\.YTD\.tweets?\.part\d+\s*=\s*/.exec(raw)
    if (!prefix) return { error: "error" }
    const json = raw.slice(prefix[0].length, raw.endsWith(";") ? -1 : undefined)
    if (exceedsJsonLimits(json, 3_000_000)) return { error: "large" }
    const items = JSON.parse(json)
    if (!Array.isArray(items)) return { error: "error" }
    if (total + skipped + items.length > 100000) return { error: "large" }
    for (const item of items) {
      const post = item?.tweet ?? item
      const id = digits(post?.id_str) || digits(post?.id)
      if (!id || typeof post.full_text !== "string") {
        skipped++
        continue
      }
      const created = text(post.created_at)
      const row = [
        utc(created),
        post.full_text,
        digits(post.favorite_count),
        digits(post.retweet_count),
        id,
        "https://x.com/i/web/status/" + id,
        text(post.lang),
        digits(post.in_reply_to_status_id_str) ||
          digits(post.in_reply_to_status_id),
        text(post.in_reply_to_screen_name),
        entries(post.entities?.hashtags, "text"),
        entries(post.entities?.urls, "expanded_url"),
        created,
      ]
      const length = row.reduce((size, cell) => size + cell.length, 0)
      if (length > mib) return { error: "large" }
      batch.push(row.map(guardCsvDelimiters))
      batchLength += length
      total++
      if (batch.length === 500 || batchLength >= mib) {
        flush()
        if (output > maxOutputBytes) return { error: "large" }
      }
    }
  }
  if (!total) return { error: "empty", skipped }
  if (batch.length) flush()
  if (output > maxOutputBytes) return { error: "large" }
  return {
    total,
    skipped,
    preview,
    file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
  }
}
