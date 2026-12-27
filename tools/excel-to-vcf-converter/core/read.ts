import { readWorkbookFile } from "@workspace/spreadsheet-export/read-workbook"
import { cellValue } from "@workspace/spreadsheet-export/values"
import { parseRange } from "@workspace/spreadsheet-export/range"
import type { Row, Sheet } from "./contacts"
export async function readSheets(file: File) {
  if (file.size > 32 * 1024 ** 2) throw new Error("resource")
  const book = /\.xls$/i.test(file.name)
    ? (await import("@tool/xls-to-xlsx-converter/workbook")).readXls(
        new Uint8Array(await file.arrayBuffer())
      )
    : await readWorkbookFile(file, false, 128 * 1024 ** 2)
  const sheets: Sheet[] = []
  let characters = 0
  let cells = 0
  for (const [index, name] of book.SheetNames.entries()) {
    if (book.Workbook?.Sheets?.[index]?.Hidden) continue
    const sheet = book.Sheets[name]!
    const rows = new Map<number, Row>()
    const columns = new Map<number, string>()
    let missing = false
    for (const address in sheet) {
      if (address.startsWith("!")) continue
      const cell = sheet[address]!
      if (cell.t === "e" || (cell.f && (cell.v == null || cell.t === "z"))) {
        missing = true
        continue
      }
      let value = String(cellValue(cell, "formatted") ?? "").trim()
      if (!value) continue
      // General may show long numeric phone numbers in scientific notation.
      if (
        cell.t === "n" &&
        Number.isSafeInteger(cell.v) &&
        /e[+-]\d+$/i.test(value)
      )
        value = String(cell.v)
      characters += value.length
      if (++cells > 250000 || characters > 8000000) throw new Error("resource")
      const { r, c } = parseRange(address)!.s
      const column = address.replace(/\d+$/, "")
      columns.set(c, column)
      if (!rows.has(r)) rows.set(r, {})
      rows.get(r)![column] = value
    }
    if (!rows.size) continue
    if (rows.size > 20001 || columns.size > 256) throw new Error("resource")
    const ordered = (a: number, b: number) => a - b
    sheets.push({
      name,
      missing,
      columns: [...columns.keys()].sort(ordered).map((i) => columns.get(i)!),
      rows: [...rows.keys()].sort(ordered).map((i) => rows.get(i)!),
    })
  }
  return sheets
}
