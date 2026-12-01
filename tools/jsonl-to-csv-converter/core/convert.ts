import { parseTree, type Node, type ParseError } from "jsonc-parser"
import { unparse } from "papaparse"

type Delimiter = "," | ";" | "\t"

type ConversionOptions = {
  delimiter: Delimiter
  escapeFormulas: boolean
}

type LineError = { kind: "invalidJson" | "notObject"; line: number }

type ConversionResult =
  | { kind: "success"; csv: string; rows: number; columns: number }
  | LineError
  | { kind: "noRecords" | "noColumns" }

const formulaPrefix = /^['=+@\t\r\n\uFF1D\uFF0B\uFF0D\uFF20-]/u
const separatorDirective = /^sep=[,;\t|]$/iu

function escapeText(value: string, enabled: boolean): string {
  return enabled && formulaPrefix.test(value) ? "'" + value : value
}

function readCell(source: string, value: Node, escapeFormulas: boolean) {
  if (value.type === "null") return ""
  if (value.type === "string") return escapeText(value.value, escapeFormulas)
  // Keep the original numeric tokens, including those inside objects and arrays.
  return source.slice(value.offset, value.offset + value.length)
}

function convertJsonlToCsv(
  input: string,
  { delimiter, escapeFormulas }: ConversionOptions
): ConversionResult {
  const fields = new Set<string>()
  const records: Map<string, string>[] = []
  const lines = input.replace(/^\uFEFF/u, "").split("\n")

  for (const [index, source] of lines.entries()) {
    if (/^[ \t\r]*$/u.test(source)) continue

    const errors: ParseError[] = []
    const record = parseTree(source, errors, { disallowComments: true })
    if (errors.length || !record)
      return { kind: "invalidJson", line: index + 1 }
    if (record.type !== "object") return { kind: "notObject", line: index + 1 }

    const row = new Map<string, string>()
    for (const property of record.children!) {
      const [key, value] = property.children!
      fields.add(key!.value)
      row.set(key!.value, readCell(source, value!, escapeFormulas))
    }
    records.push(row)
  }

  if (!records.length) return { kind: "noRecords" }
  if (!fields.size) return { kind: "noColumns" }

  const columns = [...fields]
  const csv = unparse(
    {
      fields: columns.map((field) => escapeText(field, escapeFormulas)),
      data: records.map((record) =>
        columns.map((field) => record.get(field) ?? "")
      ),
    },
    {
      delimiter,
      // Preserve blank single-cell records and literal spreadsheet separator directives.
      quotes: (value) =>
        columns.length === 1 &&
        (value === "" || separatorDirective.test(value)),
    }
  )
  return { kind: "success", csv, rows: records.length, columns: fields.size }
}

export { convertJsonlToCsv }
export type { ConversionOptions, ConversionResult, Delimiter }
