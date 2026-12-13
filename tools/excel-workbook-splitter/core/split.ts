import { zipSync } from "fflate"
import type { WorkBook, WorkSheet } from "xlsx"
import { readXlsx } from "@tool/xlsx-to-ods-converter/reader"
import { writeXlsx } from "@workspace/spreadsheet-conversion"
import {
  safeName,
  uniqueSheetNames,
} from "@workspace/spreadsheet-export/filenames"

const xlsx = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"

// Build each sheet from saved values so a workbook never carries references,
// links, comments or the shared string table of an unselected sheet.
function snapshot(sheet: WorkSheet) {
  const data: WorkSheet = {}
  for (const key of ["!ref", "!merges", "!cols", "!rows"])
    if (sheet[key]) data[key] = sheet[key]
  let missing = 0
  for (const [address, cell] of Object.entries(sheet)) {
    if (address.startsWith("!")) continue
    if (cell.v == null || cell.t === "z") {
      if (cell.f || cell.F) missing++
      continue
    }
    data[address] = { t: cell.t, v: cell.v, z: cell.z }
  }
  return { data, missing }
}
export function openWorkbook(bytes: Uint8Array) {
  // A stale worksheet dimension would silently truncate the new workbook.
  const { book, info } = readXlsx(bytes, { cellStyles: true, nodim: true })
  const sheets = info.sheets.map(({ name, range, hidden }) => {
    const { data, missing } = snapshot(book.Sheets[name]!)
    book.Sheets[name] = data
    return { name, range, hidden, missing }
  })
  return { book, sheets }
}
export type Sheet = ReturnType<typeof openWorkbook>["sheets"][number]

export function split(book: WorkBook, filename: string, names: string[]) {
  if (names.length > 0xffff) throw new Error("too large for ZIP")
  const files: Record<string, Uint8Array> = Object.create(null)
  const titles = uniqueSheetNames(names)
  const date1904 = book.Workbook?.WBProps?.date1904
  for (const [index, name] of names.entries()) {
    const bytes = writeXlsx({
      SheetNames: [name],
      Sheets: { [name]: book.Sheets[name]! },
      Workbook: { WBProps: { date1904 } },
    })
    const title = titles[index] + ".xlsx"
    if (names.length === 1)
      return { filename: title, blob: new Blob([bytes], { type: xlsx }) }
    files[title] = new Uint8Array(bytes)
  }
  const zip = zipSync(files, { level: 0 }).buffer as ArrayBuffer
  return {
    filename: safeName(filename.replace(/\.xlsx$/i, "")) + "-sheets.zip",
    blob: new Blob([zip], { type: "application/zip" }),
  }
}
