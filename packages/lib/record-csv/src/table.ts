import Papa from "papaparse"

import { normalizeCsvRecordEndings } from "./record-endings"
import type { CsvLinebreak } from "./record-endings"

import { delimiters } from "./separators"

type Encoding = "utf-8" | "utf-16le" | "utf-16be"

export type CsvFormat = {
  delimiter: string
  linebreak: CsvLinebreak
  finalLinebreak: boolean
  directive: string
  encoding: Encoding
  bom: boolean
  extension: "csv" | "tsv"
}

export type CsvDocument = {
  rows: string[][]
  blankRows?: ReadonlySet<number>
  format: CsvFormat
}

export function readCsv(
  bytes: Uint8Array,
  fileName: string,
  separator?: string
): CsvDocument {
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  const text = new TextDecoder(encoding, {
    fatal: true,
    ignoreBOM: true,
  }).decode(bytes)
  return parseCsv(text, fileName, encoding, separator)
}

export function readCsvTable(bytes: Uint8Array, filename: string) {
  if (/\.tsv$/i.test(filename)) return readCsv(bytes, filename)
  try {
    const comma = readCsv(bytes, filename, ",")
    const width = comma.rows[0]!.length
    // Prefer a consistent comma-delimited table over a guess based on other punctuation.
    if (
      !comma.format.directive &&
      width > 1 &&
      comma.rows.every(
        (row) => row.length === width || (row.length === 1 && row[0] === "")
      )
    )
      return comma
  } catch {
    // A different delimiter can make valid quoted fields unparseable as comma CSV.
  }
  return readCsv(bytes, filename)
}

function detectDelimiter(body: string) {
  const { text, linebreak, quotedDelimiter } = normalizeCsvRecordEndings(
    body,
    delimiters
  )
  // Respect quoted field boundaries before scoring punctuation such as decimal commas.
  if (quotedDelimiter) return quotedDelimiter
  // Papa counts leading blank lines toward the preview limit. Skip them
  // only for detection so the parsed table retains its original row positions.
  const sample = text.replace(/^[\r\n]+/, "")
  let detected = ","
  let best = 0
  let bestWidth = 1
  for (const delimiter of delimiters) {
    const { data } = Papa.parse<string[]>(sample, {
      delimiter,
      newline: linebreak,
      preview: 20,
      skipEmptyLines: true,
    })
    const widths = new Map<number, number>()
    for (const row of data) {
      if (row.length > 1)
        widths.set(row.length, (widths.get(row.length) ?? 0) + 1)
    }
    // Prefer a repeated column count. In a tie, keep the wider table.
    for (const [width, count] of widths) {
      const score = count / data.length
      if (score > best || (score === best && width > bestWidth)) {
        best = score
        bestWidth = width
        detected = delimiter
      }
    }
  }
  return detected
}

export function parseCsv(
  text: string,
  fileName = "",
  encoding: Encoding = "utf-8",
  separator?: string
): CsvDocument {
  const bom = text.startsWith("\uFEFF")
  if (bom) text = text.slice(1)
  const directive = /^sep=([,;\t|])(?:\r\n|\r|\n)/i.exec(text)
  const body = text.slice(directive?.[0].length ?? 0)
  if (!body) throw new Error("empty")
  if (body.includes("\0")) throw new Error("invalid")

  const namedTsv = /\.tsv$/i.test(fileName)
  const delimiter =
    separator ?? directive?.[1] ?? (namedTsv ? "\t" : detectDelimiter(body))
  const normalized = normalizeCsvRecordEndings(body, [delimiter])
  const { linebreak } = normalized
  const result = Papa.parse<string[]>(normalized.text, {
    delimiter,
    newline: linebreak,
  })
  if (result.errors.some((error) => error.type === "Quotes"))
    throw new Error("invalid")

  const finalLinebreak = normalized.text.endsWith(linebreak)
  if (finalLinebreak) result.data.pop()

  return {
    rows: result.data,
    ...(normalized.blankRows.size && { blankRows: normalized.blankRows }),
    format: {
      delimiter,
      linebreak,
      finalLinebreak,
      directive: directive
        ? directive[0].replace(directive[1]!, delimiter)
        : "",
      encoding,
      bom,
      extension:
        namedTsv || (!/\.csv$/i.test(fileName) && delimiter === "\t")
          ? "tsv"
          : "csv",
    },
  }
}

export function serializeCsvRow(
  fields: readonly (string | undefined)[],
  delimiter: string
) {
  return fields
    .map((field = "") => {
      // Quoting other common separators also keeps dialect detection stable on reimport.
      const quote =
        (fields.length === 1 && field === "") ||
        // A literal "sep=" followed by an empty cell can look like an Excel directive.
        /^sep=$/i.test(field) ||
        /[,;|\t"\r\n]/.test(field) ||
        field !== field.trim()
      return quote ? `"${field.replaceAll('"', '""')}"` : field
    })
    .join(delimiter)
}

export function serializeCsv(
  rows: string[][],
  columns: number[] | undefined,
  format: CsvFormat
) {
  const { delimiter, linebreak, directive, finalLinebreak } = format
  const records = rows.map((row) => {
    const fields = columns ? columns.map((column) => row[column]) : row
    while (fields.at(-1) === undefined && fields.length > 1) fields.pop()
    return serializeCsvRow(fields, delimiter)
  })
  return (
    directive +
    records.join(linebreak) +
    (finalLinebreak && records.length ? linebreak : "")
  )
}

export function encodeCsv(text: string, { encoding, bom }: CsvFormat) {
  const content = bom ? "\uFEFF" + text : text
  if (encoding === "utf-8") return new TextEncoder().encode(content)

  const bytes = new Uint8Array(content.length * 2)
  const view = new DataView(bytes.buffer)
  for (let index = 0; index < content.length; index++) {
    view.setUint16(
      index * 2,
      content.charCodeAt(index),
      encoding === "utf-16le"
    )
  }
  return bytes
}
