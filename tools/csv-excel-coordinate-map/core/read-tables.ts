import { parse } from "papaparse"
import { read, set_cptable, utils } from "xlsx"
import type { CellObject, WorkSheet } from "xlsx"
import { buildTable, type Cell } from "./table"

function fromCsv(bytes: Uint8Array, filename: string) {
  const encoding =
    bytes[0] === 0xff && bytes[1] === 0xfe
      ? "utf-16le"
      : bytes[0] === 0xfe && bytes[1] === 0xff
        ? "utf-16be"
        : "utf-8"
  const text = new TextDecoder(encoding, { fatal: true }).decode(bytes)
  const directive = /^sep=([,;\t|])(?:\r\n|\r|\n)/i.exec(text)
  const result = parse<string[]>(
    directive ? text.slice(directive[0].length) : text,
    {
      delimiter: directive?.[1] ?? "",
      delimitersToGuess: [",", ";", "\t", "|"],
      skipEmptyLines: "greedy",
    }
  )
  if (
    text.includes("\0") ||
    result.errors.some(({ type }) => type === "Quotes")
  ) {
    throw new Error("Invalid CSV")
  }
  return [buildTable(filename, result.data)]
}

function valueOf(cell: CellObject): Cell {
  if (cell.t === "e") return utils.format_cell(cell)
  if (cell.v instanceof Date) return cell.v.toJSON()
  return cell.v ?? null
}

function sheetRows(sheet: WorkSheet): Cell[][] {
  const rows: Cell[][] = []
  const firstColumn = utils.decode_range(sheet["!ref"] ?? "A1").s.c
  sheet["!data"]?.forEach((source) => {
    const row: Cell[] = []
    source.forEach((cell, column) => {
      const value = valueOf(cell)
      if (value !== null && String(value).trim())
        row[column - firstColumn] = value
    })
    if (row.length) rows.push(row)
  })
  return rows
}

export async function readTables(bytes: Uint8Array, filename: string) {
  if (/\.csv$/i.test(filename)) return fromCsv(bytes, filename)
  const signature = new DataView(
    bytes.buffer,
    bytes.byteOffset,
    bytes.byteLength
  )
  const biff = bytes[0] === 0x09 && bytes[1]! <= 8
  if (
    !/\.xlsx?$/i.test(filename) ||
    bytes.length < 4 ||
    (!biff && ![0x504b0304, 0xd0cf11e0].includes(signature.getUint32(0)))
  ) {
    throw new Error("Invalid Excel file")
  }
  if (/\.xls$/i.test(filename))
    set_cptable(await import("xlsx/dist/cpexcel.full.mjs"))
  const book = read(bytes, {
    dense: true,
    cellDates: true,
    cellFormula: false,
    sheetStubs: true,
    UTC: true,
    cellHTML: false,
  })
  return book.SheetNames.map((name) =>
    buildTable(name, sheetRows(book.Sheets[name]!))
  )
}
