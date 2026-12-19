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

export function read(source: string, delimiter: string) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  if (!source) return null
  try {
    const { rows, blankRows, format } = parseCsv(
      source,
      "",
      "utf-8",
      delimiter || undefined
    )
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
