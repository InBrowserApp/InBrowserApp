import { utils } from "xlsx"
import type { WorkBook } from "xlsx"
import { describe } from "@workspace/spreadsheet-conversion"
import {
  prepareNumbersTable,
  type Source,
} from "@workspace/spreadsheet-conversion/numbers"
export { readNumbers } from "@workspace/spreadsheet-conversion/numbers"

export function worksheetName(source: string, used: Set<string>) {
  const clean =
    Array.from(source, (character) =>
      character < " " || "\\/:*?[]".includes(character) ? "_" : character
    )
      .join("")
      .trim()
      .replace(/^'+|'+$/g, "")
      .trim() || "Table"
  const truncate = (value: string, length: number) => {
    let result = ""
    for (const character of value) {
      if (result.length + character.length > length) break
      result += character
    }
    return result
  }
  let name = truncate(clean, 31).trimEnd().replace(/'+$/g, "").trimEnd()
  let index = 2
  while (used.has(name.toLowerCase())) {
    const suffix = ` (${index++})`
    name = truncate(clean, 31 - suffix.length) + suffix
  }
  used.add(name.toLowerCase())
  return name
}

export function prepare(book: WorkBook) {
  const used = new Set<string>()
  const sources: Source[] = []
  const sheets: WorkBook["Sheets"] = Object.create(null)
  const names = book.SheetNames.map((key) => {
    const sheet = book.Sheets[key]!
    const source = prepareNumbersTable(book, sheet, "xlsx")
    const bounds = utils.decode_range(sheet["!ref"] ?? "A1")
    if (bounds.e.r >= 1048576 || bounds.e.c >= 16384)
      throw new Error("unsupported")
    sources.push(source)
    const name = worksheetName(`${source.sheet} - ${source.table}`, used)
    sheets[name] = sheet
    return name
  })
  book.SheetNames = names
  book.Sheets = sheets
  const info = describe(book)
  info.sheets.forEach((sheet, index) => {
    sheet.source = sources[index]!
  })
  return info
}
