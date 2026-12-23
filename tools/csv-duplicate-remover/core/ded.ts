import {
  parseCsv,
  serializeCsv,
  type CsvFormat,
} from "@workspace/record-csv/table"
export const separators = {
  auto: "",
  comma: ",",
  tab: "\t",
  semicolon: ";",
  pipe: "|",
}
export const limit = 256 * 1024

// In unquoted ranges, decimal commas may outnumber the actual separators.
// Prefer spreadsheet tabs and require confirmation for other ties.
function detect(source: string) {
  if (source.includes('"') || /^\uFEFF?sep=[,;\t|][\r\n]/i.test(source)) return
  const lines = source.split(/[\r\n]+/).filter(Boolean)
  if (lines.length < 2) return
  let match: string | undefined
  for (const candidate of ["\t", ",", ";", "|"]) {
    const width = lines[0]!.split(candidate).length
    if (
      width < 2 ||
      !lines.every((line) => line.split(candidate).length === width)
    )
      continue
    if (candidate === "\t") return candidate
    if (match) return "ambiguous"
    match = candidate
  }
  return match
}

export function read(source: string, delimiter: string) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (!source) return null
  try {
    const separator = delimiter || detect(source)
    if (separator === "ambiguous") return { error: "ambiguous" } as const
    const { rows, blankRows, format } = parseCsv(source, "", "utf-8", separator)
    const records = rows.filter((_, i) => !blankRows?.has(i))
    if (!records.length) return null
    const width = records[0]!.length
    if (width > 100 || width * records.length > 50000)
      return { error: "large" } as const
    const mismatch = records.findIndex((r) => r.length !== width)
    if (mismatch >= 0) return { error: "uneven", row: mismatch + 1 } as const
    return { records, format } as const
  } catch {
    return { error: "invalid" } as const
  }
}

export function partition(
  rows: string[][],
  columns: number[] | null,
  last: boolean
) {
  const seen = new Set<string>()
  const kept: string[][] = []
  const removed: string[][] = []
  for (let i = 0; i < rows.length; i++) {
    const row = rows[last ? rows.length - 1 - i : i]!
    const fields = columns ? columns.map((c) => row[c]!) : row
    if (columns && fields.includes("")) {
      kept.push(row)
      continue
    }
    // JSON arrays distinguish composite keys even when fields contain separators.
    const key = JSON.stringify(fields)
    if (seen.has(key)) removed.push(row)
    else {
      seen.add(key)
      kept.push(row)
    }
  }
  if (last) {
    kept.reverse()
    removed.reverse()
  }
  return { kept, removed }
}

export function output(
  rows: string[][],
  header: string[] | undefined,
  format: CsvFormat
) {
  const records = header ? [header, ...rows] : rows
  const warning = records.some((row) =>
    row.some((value) => /^\s*[=+@\-＝＋＠－]/u.test(value))
  )
  return {
    warning,
    text: rows.length ? serializeCsv(records, undefined, format) : "",
  }
}
