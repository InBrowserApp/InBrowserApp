import { parseCsv } from "./table"

export { separators } from "./grid"

// Keep physical blank lines separate from quoted empty cells. Ask the caller
// to choose when several delimiters produce consistent columns.
export function readRecords(
  source: string,
  delimiter: string,
  maxCells: number
) {
  try {
    const { rows, blankRows, format } = parseCsv(
      source,
      "",
      "utf-8",
      delimiter || undefined
    )
    const records = rows.filter((_, i) => !blankRows?.has(i))
    if (!records.length) return null
    const columns = records[0]!.length
    if (columns > 100 || columns * records.length > maxCells)
      return { error: "large" } as const
    const mismatch = records.findIndex((row) => row.length !== columns)
    if (mismatch !== -1) return { error: "uneven", row: mismatch + 1 } as const
    if (
      !delimiter &&
      !format.directive &&
      !source.includes('"') &&
      columns > 1
    ) {
      for (const candidate of [",", ";", "|", "\t"]) {
        if (candidate === format.delimiter) continue
        const width = records[0]!.join("").split(candidate).length
        if (
          width > 1 &&
          records.every((row) => row.join("").split(candidate).length === width)
        )
          return { error: "ambiguous" } as const
      }
    }
    return { records, columns, delimiter: format.delimiter } as const
  } catch {
    return { error: "invalid" } as const
  }
}
