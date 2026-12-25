import { readWorkbookFile } from "@workspace/spreadsheet-export/read-workbook"
import { cellValue } from "@workspace/spreadsheet-export/values"

export type Formula = {
  sheet: string
  address: string
  formula: string
  result: string | null
}

export async function extract(file: File) {
  if (file.size > 32 * 1024 ** 2) throw new Error("resource")
  const book = await readWorkbookFile(file, true, 128 * 1024 ** 2)
  let characters = 0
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
      const result = value === null ? null : String(value)
      characters += cell.f.length + (result?.length ?? 0)
      if (rows.length >= 100_000 || characters > 8_000_000)
        throw new Error("resource")
      rows.push({
        sheet,
        address,
        formula: "=" + cell.f,
        result,
      })
    }
  }
  return rows
}
