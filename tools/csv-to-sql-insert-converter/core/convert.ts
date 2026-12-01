import { normalizeCsvRecordEndings } from "@workspace/record-csv/record-endings"
import Papa from "papaparse"

export type Dialect = "sqlite" | "postgresql"
export type Delimiter = "auto" | "," | ";" | "\t"
export type Options = {
  table: string
  schema: string
  dialect: Dialect
  delimiter: Delimiter
  header: boolean
  emptyAsNull: boolean
}

export type ConversionResult =
  | { kind: "success"; sql: string; rows: number; columns: number }
  | { kind: "invalidTable" | "invalidSchema" | "noRecords" }
  | { kind: "invalidCsv"; row: number }
  | { kind: "invalidColumn" | "duplicateColumn"; column: number }
  | { kind: "wrongWidth"; row: number; actual: number; expected: number }
  | { kind: "nulValue"; row: number; column: number }

const delimiters = [",", ";", "\t"]
const batchSize = 500
const encoder = new TextEncoder()

function validIdentifier(value: string, dialect: Dialect) {
  return (
    !!value.trim() &&
    !value.includes("\0") &&
    (dialect === "sqlite" || encoder.encode(value).length <= 63)
  )
}

function quoteIdentifier(value: string) {
  return '"' + value.replaceAll('"', '""') + '"'
}

function quoteValue(value: string, options: Options) {
  if (value === "" && options.emptyAsNull) return "NULL"
  const escaped = value.replaceAll("'", "''")
  if (options.dialect === "postgresql" && escaped.includes("\\")) {
    return "E'" + escaped.replaceAll("\\", "\\\\") + "'"
  }
  return "'" + escaped + "'"
}

function detectDelimiter(source: string) {
  const { text, linebreak } = normalizeCsvRecordEndings(source, delimiters)
  // Skip empty records while guessing so a final newline does not skew detection.
  const { meta, errors } = Papa.parse(text, {
    newline: linebreak,
    delimitersToGuess: delimiters,
    skipEmptyLines: true,
    preview: 1,
  })
  if (!errors.some(({ code }) => code === "UndetectableDelimiter")) {
    return meta.delimiter
  }
  // Use the first record when uneven widths prevent reliable sample detection.
  return (
    delimiters.find((delimiter) => {
      const { data } = Papa.parse<string[]>(text, {
        delimiter,
        newline: linebreak,
        preview: 1,
      })
      return (data[0]?.length ?? 0) > 1
    }) ?? meta.delimiter
  )
}

export function convertCsvToSql(
  source: string,
  options: Options,
  filename = ""
): ConversionResult {
  const { table, dialect, header } = options
  const schema = options.schema.trim() ? options.schema : ""
  if (!validIdentifier(table, dialect)) return { kind: "invalidTable" }
  if (schema && !validIdentifier(schema, dialect))
    return { kind: "invalidSchema" }

  const input = source.replace(/^\uFEFF/, "")
  const directive = /^sep=([,;\t])(?:\r\n|\r|\n)/i.exec(input)
  const body = input.slice(directive?.[0].length ?? 0)
  const delimiter =
    options.delimiter === "auto"
      ? (directive?.[1] ??
        (/\.tsv$/i.test(filename) ? "\t" : detectDelimiter(body)))
      : options.delimiter
  const { text, linebreak } = normalizeCsvRecordEndings(body, [delimiter])
  const { data, errors } = Papa.parse<string[]>(text, {
    delimiter,
    newline: linebreak,
  })
  const quoteError = errors.find(({ type }) => type === "Quotes")
  if (quoteError) return { kind: "invalidCsv", row: quoteError.row! + 1 }
  // Papa Parse reports an extra empty record after the final line break.
  if (text.endsWith(linebreak)) data.pop()
  const first = data[0]
  const firstDataIndex = header ? 1 : 0
  if (!first || data.length === firstDataIndex) return { kind: "noRecords" }

  const columnCount = first.length
  const target = [schema, table].filter(Boolean).map(quoteIdentifier).join(".")
  let columns = ""
  if (header) {
    const names = new Set<string>()
    for (const [index, name] of first.entries()) {
      if (!validIdentifier(name, dialect)) {
        return { kind: "invalidColumn", column: index + 1 }
      }
      const key =
        dialect === "sqlite"
          ? name.replace(/[A-Z]/g, (char) => char.toLowerCase())
          : name
      if (names.has(key)) return { kind: "duplicateColumn", column: index + 1 }
      names.add(key)
    }
    columns = " (" + first.map(quoteIdentifier).join(", ") + ")"
  }

  const insert = `INSERT INTO ${target}${columns} VALUES\n`
  const statements: string[] = []
  let batch: string[] = []
  for (let index = firstDataIndex; index < data.length; index++) {
    const fields = data[index]!
    const row = index + 1
    if (fields.length !== columnCount) {
      return {
        kind: "wrongWidth",
        row,
        actual: fields.length,
        expected: columnCount,
      }
    }
    const nul = fields.findIndex((field) => field.includes("\0"))
    if (nul !== -1) return { kind: "nulValue", row, column: nul + 1 }
    batch.push(
      "  (" + fields.map((field) => quoteValue(field, options)).join(", ") + ")"
    )
    if (batch.length === batchSize || row === data.length) {
      statements.push(insert + batch.join(",\n") + ";")
      batch = []
    }
  }
  return {
    kind: "success",
    sql: statements.join("\n\n") + "\n",
    rows: data.length - firstDataIndex,
    columns: columnCount,
  }
}
