import { parseCsv, readCsv, serializeCsvRow } from "@workspace/record-csv/table"

export type Request = { source: string | File; from: string; to: string }
export type Result =
  | {
      kind: "success"
      input: string
      output: string
      text: string
      rows: number
      columns: number
    }
  | { kind: "invalid" | "noData" | "error" }

// Prefer pasted spreadsheet tabs over decimal commas only for a consistent,
// unquoted grid. Let the CSV reader handle quoted cells and Excel hints.
function pastedDelimiter(text: string) {
  if (!text.includes("\t") || text.includes('"') || /^\uFEFF?sep=/i.test(text))
    return
  let width
  for (const [line] of text.matchAll(/[^\r\n]+/g)) {
    const count = line.split("\t").length
    width ??= count
    if (count === 1 || count !== width) return
  }
  return "\t"
}

export async function convert({ source, from, to }: Request): Promise<Result> {
  let table
  try {
    table =
      typeof source === "string"
        ? parseCsv(source, "", undefined, from || pastedDelimiter(source))
        : readCsv(
            new Uint8Array(await source.arrayBuffer()),
            source.name,
            from || undefined
          )
  } catch (error) {
    return {
      kind:
        error instanceof Error && error.message === "empty"
          ? "noData"
          : "invalid",
    }
  }
  const { rows, format, blankRows } = table
  const input = format.delimiter
  const output = to || (input === "," ? "\t" : ",")
  let columns = 0
  const lines = rows.map((fields, i) => {
    columns = Math.max(columns, fields.length)
    return blankRows?.has(i) ? "" : serializeCsvRow(fields, output)
  })
  const text =
    lines.join(format.linebreak) +
    (format.finalLinebreak ? format.linebreak : "")
  return { kind: "success", input, output, text, rows: rows.length, columns }
}
