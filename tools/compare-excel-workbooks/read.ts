import {
  readWorkbookFile,
  saved,
} from "@workspace/spreadsheet-export/read-workbook"
import { cellValue } from "@workspace/spreadsheet-export/values"
import type { Book, Cell } from "./core/compare"

export async function readBook(file: File): Promise<Book> {
  const book = await readWorkbookFile(file, true)
  const result: Book = new Map()
  for (const name of book.SheetNames) {
    const cells = new Map<string, Cell>()
    const sheet = book.Sheets[name]
    if (!sheet) throw new Error("Missing sheet")
    if (sheet["!type"] && sheet["!type"] !== "sheet") continue
    for (const [address, cell] of Object.entries(sheet)) {
      if (address.startsWith("!")) continue
      // Newer Excel errors can have display text but no numeric error code.
      const error = cell.t === "e" ? cell.w : undefined
      if (!saved(cell) && error === undefined) continue
      const raw = error ?? cellValue(cell, "raw")
      // Keep literal strings distinct from numbers, booleans and Excel errors.
      const value =
        typeof raw === "string" && cell.t !== "e"
          ? JSON.stringify(raw)
          : String(raw ?? "")
      cells.set(address, {
        value,
        formula: cell.f === undefined ? undefined : "=" + cell.f,
      })
    }
    result.set(name, cells)
  }
  if (!result.size) throw new Error("No worksheets")
  return result
}
