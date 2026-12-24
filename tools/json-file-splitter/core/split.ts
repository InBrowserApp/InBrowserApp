import { fitDownloadName } from "@workspace/ui/lib/fit-download-name"
export type SplitMode = "rows" | "bytes"
export type SplitError =
  | {
      kind:
        | "noRows"
        | "invalidJson"
        | "encoding"
        | "tooMany"
        | "fileLimit"
        | "invalidSize"
        | "invalidLimit"
    }
  | { kind: "invalidLine"; line: number }
  | { kind: "tooLarge"; row: number; bytes: number }

function space(b: number) {
  return b === 32 || b === 9 || b === 10 || b === 13
}

// UTF-8 continuation bytes cannot be ASCII delimiters. Locate array boundaries
// without rebuilding JSON values, then validate each complete record natively.
function arrayEnd(data: Uint8Array, start: number, end: number) {
  let quoted = false,
    depth = 0
  for (let i = start; i < end; i++) {
    const b = data[i]
    if (quoted && b === 92) i++ // escaped byte
    else if (b === 34) quoted = !quoted
    else if (!quoted) {
      if (b === 44 && depth === 0) return i
      if (b === 91 || b === 123) depth++
      if (b === 93 || b === 125) depth--
    }
  }
  return end
}

export function splitJson(
  data: Uint8Array,
  filename: string,
  limit: number,
  mode: SplitMode
): { files: File[]; totalRows: number; zipName: string } | SplitError {
  const lines = /\.(?:jsonl|ndjson)$/i.test(filename)
  const ext = lines ? filename.split(".").pop()!.toLowerCase() : "json"
  const stem = fitDownloadName(
    filename.replace(/\.(?:jsonl?|ndjson)$/i, "").trim() || "data",
    "-part-0001.ndjson".length
  )
  let start = data[0] === 239 && data[1] === 187 && data[2] === 191 ? 3 : 0
  let end = data.length
  if (!lines) {
    while (space(data[start]!)) start++
    while (space(data[end - 1]!)) end--
    if (start >= end) return { kind: "noRows" }
    if (data[start++] !== 91 || data[--end] !== 93)
      return { kind: "invalidJson" }
  }
  const files: File[] = []
  const decoder = new TextDecoder("utf-8", { fatal: true, ignoreBOM: true })
  const bySize = mode === "bytes"
  // One reusable part buffer. JSONL may need one extra trailing newline.
  const buffer = new Uint8Array(
    Math.min(data.length + 1, bySize ? limit : Infinity)
  )
  let used = 0,
    count = 0,
    totalRows = 0,
    line = 0
  function finish() {
    if (!lines) buffer[used++] = 93
    const number = String(files.length + 1).padStart(4, "0")
    files.push(
      new File([buffer.subarray(0, used)], stem + "-part-" + number + "." + ext)
    )
    count = used = 0
  }
  while (start <= end) {
    line++
    const separator = lines
      ? data.indexOf(10, start)
      : arrayEnd(data, start, end)
    let stop = separator < 0 ? end : separator
    let left = start
    start = stop + 1
    while (left < stop && space(data[left]!)) left++
    while (stop > left && space(data[stop - 1]!)) stop--
    if (left === stop) {
      if (lines) continue
      return { kind: totalRows || start <= end ? "invalidJson" : "noRows" }
    }
    const record = data.subarray(left, stop)
    let text: string
    try {
      text = decoder.decode(record)
    } catch {
      return { kind: "encoding" }
    }
    try {
      JSON.parse(text)
    } catch {
      return lines ? { kind: "invalidLine", line } : { kind: "invalidJson" }
    }
    const bytes = record.length + (lines ? 1 : 2)
    if (bySize && bytes > limit)
      return { kind: "tooLarge", row: totalRows + 1, bytes }
    if (bySize ? used + bytes > limit : count === limit) finish()
    if (files.length === 2000) return { kind: "tooMany" }
    if (!lines) buffer[used++] = count ? 44 : 91
    buffer.set(record, used)
    used += record.length
    if (lines) buffer[used++] = 10
    count++
    totalRows++
  }
  if (!count) return { kind: "noRows" }
  finish()
  return { files, totalRows, zipName: stem + "-split.zip" }
}
