import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Result =
  | { error: "large" | "invalid" | "error" | "empty" }
  | { total: number; sites: number; preview: string[][]; file: Blob }

function previewCell(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}
function row(
  visit: unknown
):
  | [
      utc: string,
      hostname: string,
      title: string,
      url: string,
      transition: string,
      micros: string,
    ]
  | undefined {
  if (!visit || typeof visit !== "object") return
  const {
    url,
    time_usec: time,
    title,
    page_transition: transition,
  } = visit as Record<string, unknown>
  if (
    typeof url !== "string" ||
    !url.trim() ||
    (title != null && typeof title !== "string") ||
    (transition != null && typeof transition !== "string")
  )
    return
  const micros =
    typeof time === "string" && /^\d+$/.test(time) ? Number(time) : time
  if (typeof micros !== "number" || !Number.isSafeInteger(micros) || micros < 0)
    return
  const iso =
    new Date(Math.floor(micros / 1000)).toISOString().slice(0, -1) +
    String(micros % 1000).padStart(3, "0") +
    "Z"
  let host = ""
  try {
    host = new URL(url).hostname
  } catch {
    // Preserve the recorded address even when it has no parseable host.
  }
  return [iso, host, title ?? "", url, transition ?? "", String(micros)]
}
export async function convert(file: File): Promise<Result> {
  if (file.size > 50 * 1024 * 1024) return { error: "large" }
  let input: unknown
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
    input = JSON.parse(text)
  } catch {
    return { error: "error" }
  }
  if (
    !input ||
    typeof input !== "object" ||
    !("Browser History" in input) ||
    !Array.isArray(input["Browser History"])
  )
    return { error: "invalid" }
  const visits = input["Browser History"]
  if (!visits.length) return { error: "empty" }
  if (visits.length > 250000) return { error: "large" }
  const hosts = new Set<string>()
  const chunks: BlobPart[] = ["\uFEFF"]
  const batch: string[][] = [
    ["visited_utc", "hostname", "title", "url", "page_transition", "time_usec"],
  ]
  const preview: string[][] = []
  for (const [i, visit] of visits.entries()) {
    const cells = row(visit)
    if (!cells) return { error: "invalid" }
    if (cells[1]) hosts.add(cells[1])
    if (i < 10) preview.push(cells.slice(0, 3).map(previewCell))
    batch.push(cells.map(guardCsvDelimiters))
    if ((i + 1) % 1000 === 0 || i + 1 === visits.length) {
      const [first, ...rest] = batch
      const csv = writeCsv(
        first!,
        rest,
        /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
      )
      chunks.push(new Blob([csv]))
      batch.length = 0
    }
  }
  return {
    total: visits.length,
    sites: hosts.size,
    preview,
    file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
  }
}
