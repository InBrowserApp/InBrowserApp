import { zipSync } from "fflate"
import { utils, type WorkBook, type WorkSheet } from "xlsx"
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
    // An array formula may declare results with no corresponding cell in the file.
    // Count its range once and subtract only the cached values we actually see.
    if (cell.F && cell.f) {
      const { s, e } = utils.decode_range(cell.F)
      missing += (e.r - s.r + 1) * (e.c - s.c + 1)
    }
    if (cell.v == null || cell.t === "z") {
      if (cell.f && !cell.F) missing++
      continue
    }
    if (cell.F) missing--
    data[address] = { t: cell.t, v: cell.v, z: cell.z }
  }
  return { data, missing }
}
export function openWorkbook(
  bytes: Uint8Array,
  { preserveErrors = false }: { preserveErrors?: boolean | "all" } = {}
) {
  // A stale worksheet dimension would silently truncate the new workbook.
  const { book, info } = readXlsx(
    bytes,
    { cellStyles: true, nodim: true },
    preserveErrors
  )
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
    // Otherwise SheetJS inherits custom formats (including literal text)
    // from other worksheets via its module-wide format table.
    const output = {
      SSF: { 0: "General" },
      SheetNames: [name],
      Sheets: { [name]: book.Sheets[name]! },
      Workbook: { WBProps: { date1904 } },
    }
    const bytes = writeXlsx(output)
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
