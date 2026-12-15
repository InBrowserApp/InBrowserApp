import {
  encodeCsv,
  parseCsv,
  readCsv,
  serializeCsv,
  type CsvDocument,
} from "@workspace/record-csv/table"

// A single long row in a sparse input can otherwise expand to billions of cells.
const cellLimit = 1_000_000
export type Request = { source: string | File; separator: string }
export type Result =
  | { kind: "success"; rows: string[][]; blob: Blob; delimiter: string }
  | { kind: "tooLarge"; limit: number }
  | { kind: "noData" | "invalid" | "failed" }

export async function transpose({
  source,
  separator,
}: Request): Promise<Result> {
  let table: CsvDocument
  try {
    // A pasted spreadsheet can have more decimal commas than field separators.
    const pastedTabs = typeof source === "string" && /^[^"\r\n]*\t/.test(source)
    const delimiter = separator || (pastedTabs ? "\t" : undefined)
    table =
      typeof source === "string"
        ? parseCsv(source, "", undefined, delimiter)
        : readCsv(
            new Uint8Array(await source.arrayBuffer()),
            source.name,
            delimiter
          )
  } catch (error) {
    if (error instanceof Error && error.message === "empty")
      return { kind: "noData" }
    return { kind: "invalid" }
  }
  const { rows, format } = table
  const width = rows.reduce((max, row) => Math.max(max, row.length), 0)
  if (width * rows.length > cellLimit)
    return { kind: "tooLarge", limit: cellLimit }
  if (!rows.some((row) => row.some((cell) => cell.trim())))
    return { kind: "noData" }

  const output = Array.from({ length: width }, (_, col) =>
    rows.map((row) => row[col] ?? "")
  )
  const csv = serializeCsv(output, undefined, format)
  const mime =
    format.delimiter === "\t" ? "text/tab-separated-values" : "text/csv"
  return {
    kind: "success",
    rows: output,
    delimiter: format.delimiter,
    blob: new Blob([encodeCsv(csv, format)], {
      type: mime + ";charset=" + format.encoding,
    }),
  }
}
