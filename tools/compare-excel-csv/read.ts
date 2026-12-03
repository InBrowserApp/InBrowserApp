import { readCsv } from "@workspace/record-csv/table"
import { read, set_cptable, utils } from "xlsx"
import type { WorkSheet } from "xlsx"
import { toSheet } from "./core/table"

function sheetRows(sheet: WorkSheet): string[][] {
  return (sheet["!data"] ?? []).map((row) =>
    row.map((cell) => (cell?.v == null ? "" : utils.format_cell(cell)))
  )
}

export async function readSheets(file: File) {
  const bytes = new Uint8Array(await file.arrayBuffer())
  if (/\.csv$/i.test(file.name)) {
    return [toSheet(file.name, readCsv(bytes, file.name).rows)]
  }

  const signature = new DataView(bytes.buffer)
  const biff = bytes[0] === 0x09 && bytes[1]! <= 8
  if (
    !/\.xlsx?$/i.test(file.name) ||
    bytes.length < 4 ||
    (!biff && ![0x504b0304, 0xd0cf11e0].includes(signature.getUint32(0)))
  )
    throw new Error("Invalid workbook")

  if (/\.xls$/i.test(file.name)) {
    set_cptable(await import("xlsx/dist/cpexcel.full.mjs"))
  }
  const book = read(bytes, { dense: true, cellHTML: false })
  const sheets = book.SheetNames.flatMap((name) => {
    const sheet = book.Sheets[name]
    return sheet && (!sheet["!type"] || sheet["!type"] === "sheet")
      ? [toSheet(name, sheetRows(sheet))]
      : []
  })
  if (!sheets.length) throw new Error("No worksheets")
  return sheets
}
