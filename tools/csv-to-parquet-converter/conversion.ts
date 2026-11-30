import Papa from "papaparse"
import { parquetWriteBuffer } from "hyparquet-writer"
import type { ColumnSource, SchemaElement } from "hyparquet-writer"
import type { Column, Kind, Options, Preview } from "./types"

const integerPattern = /^[+-]?\d+$/
const numberPattern = /^[+-]?(\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i
const datePattern = /^\d{4}-\d{2}-\d{2}$/
const paddedPattern = /^[+-]?0\d/
const millisecondsPerDay = 86_400_000
const delimitersToGuess = [",", ";", "\t", "|"]
const parquetTypes = {
  text: { type: "BYTE_ARRAY", converted_type: "UTF8" },
  integer: { type: "INT64" },
  number: { type: "DOUBLE" },
  boolean: { type: "BOOLEAN" },
  date: { type: "INT32", converted_type: "DATE" },
} as const satisfies Record<Kind, Partial<SchemaElement>>

function integer(value: string) {
  if (!integerPattern.test(value)) return
  const result = BigInt(value)
  if (BigInt.asIntN(64, result) !== result) return
  return result
}

function number(value: string) {
  const match = numberPattern.exec(value)
  if (!match) return
  const result = Number(value)
  if (!Number.isFinite(result)) return
  if (Number.isInteger(result) && !Number.isSafeInteger(result)) return
  if (result === 0 && /[1-9]/.test(match[1]!)) return
  return result
}

function boolean(value: string) {
  if (/^true$/i.test(value)) return true
  if (/^false$/i.test(value)) return false
  return undefined
}

function date(value: string) {
  if (!datePattern.test(value)) return
  const time = Date.parse(value)
  if (
    !Number.isFinite(time) ||
    new Date(time).toISOString().slice(0, 10) !== value
  )
    return
  return time / millisecondsPerDay
}

const read = { integer, number, boolean, date }
const typedKinds = ["integer", "number", "boolean", "date"] as const

function getColumn(name: string, values: (string | null)[]): Column {
  const examples: string[] = []
  for (const value of values) {
    if (value !== null && !examples.includes(value)) {
      examples.push(value)
      if (examples.length === 3) break
    }
  }
  const choices: Kind[] = ["text"]
  if (examples.length > 0) {
    for (const kind of typedKinds) {
      if (
        values.every(
          (value) => value === null || read[kind](value.trim()) !== undefined
        )
      ) {
        choices.push(kind)
      }
    }
  }
  const suggested = choices[1] ?? "text"
  const padded =
    (suggested === "integer" || suggested === "number") &&
    values.some((value) => value !== null && paddedPattern.test(value.trim()))
  return {
    name,
    examples: examples.map((value) => value.slice(0, 160)),
    choices,
    suggested: padded ? "text" : suggested,
  }
}

export function readCsv(text: string, { delimiter, header }: Options) {
  const detected =
    delimiter ||
    Papa.parse(text.slice(0, 64 * 1024), {
      preview: 1,
      skipEmptyLines: true,
      delimitersToGuess,
    }).meta.delimiter
  const { data, errors, meta } = Papa.parse<string[]>(text, {
    delimiter: detected,
  })
  if (errors.some(({ type }) => type === "Quotes"))
    throw new Error("Invalid CSV")
  // Papa Parse adds an empty record after the final line break.
  if (text.endsWith(meta.linebreak)) data.pop()
  const names = header ? (data.shift() ?? []) : []
  const width = data.reduce(
    (max, row) => Math.max(max, row.length),
    names.length
  )
  const reserved = new Set(names.filter(Boolean))
  const used = new Set<string>()
  const columns = Array.from({ length: width }, (_, index) => {
    const original = names[index]
    const base = original || `column_${index + 1}`
    let name = base
    if (!original || used.has(name)) {
      for (let suffix = 2; used.has(name) || reserved.has(name); suffix++) {
        name = `${base}_${suffix}`
      }
    }
    used.add(name)
    return { name, values: data.map((row) => row[index] || null) }
  })
  const preview: Preview = {
    columns: columns.map(({ name, values }) => getColumn(name, values)),
    rows: data.length,
  }
  return { columns, preview }
}

export function writeParquet(csv: ReturnType<typeof readCsv>, kinds: Kind[]) {
  const schema: SchemaElement[] = [
    { name: "root", num_children: csv.columns.length },
  ]
  const columnData: ColumnSource[] = csv.columns.map(
    ({ name, values }, index) => {
      const kind = csv.preview.columns[index]!.choices.find(
        (choice) => choice === kinds[index]
      )
      if (kind === undefined) throw new Error("Invalid output column type")
      schema.push({ name, ...parquetTypes[kind], repetition_type: "OPTIONAL" })
      if (kind === "text") return { name, data: values }
      const parse = read[kind]
      const data = values.map((value) =>
        value === null ? null : parse(value.trim())!
      )
      return { name, data }
    }
  )
  return parquetWriteBuffer({
    columnData,
    schema,
    codec: "SNAPPY",
    createdBy: "InBrowser.App",
  })
}
