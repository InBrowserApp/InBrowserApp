import { readWorkbookFile } from "@workspace/spreadsheet-export/read-workbook"
import { cellValue } from "@workspace/spreadsheet-export/values"

export type Formula = {
  sheet: string
  address: string
  formula: string
  result: string | null
}

export async function extract(file: File) {
  const book = await readWorkbookFile(file, true)
  const rows: Formula[] = []
  for (const sheet of book.SheetNames) {
    const cells = book.Sheets[sheet]
    if (!cells) throw new Error("Missing worksheet")
    if (cells["!type"] && cells["!type"] !== "sheet") continue
    for (const address in cells) {
      if (address.startsWith("!")) continue
      const cell = cells[address]
      if (!cell?.f) continue
      const value =
        cell.t === "e" && cell.w ? cell.w : cellValue(cell, "formatted")
      rows.push({
        sheet,
        address,
        formula: "=" + cell.f,
        result: value === null ? null : String(value),
      })
    }
  }
  return rows
}
