import { unzipSync, zipSync } from "fflate"
import { SSF, utils, type WorkSheet, type CellObject } from "xlsx"
import { openWorkbook } from "@tool/excel-workbook-splitter/reader"
import { writeXlsx } from "@workspace/spreadsheet-conversion"

type Row = Map<number, CellObject>
export type Sheet = {
  name: string
  columns: { index: number; label: string }[]
  issue?: "merged" | "empty" | "missing" | "formats"
}
type Table = { info: Sheet; rows: Row[]; date1904: boolean }
export type Preview = { value: string; filename: string; count: number }
type Group = { preview: Preview; rows: Row[] }

function display(cell: CellObject, date1904: boolean) {
  if (cell.t === "s") return String(cell.v)
  if (cell.t === "n" && cell.z)
    return SSF.format(cell.z, cell.v, { date1904 }) || String(cell.v)
  return utils.format_cell({ ...cell })
}

export function inspect(
  name: string,
  sheet: WorkSheet,
  missing: number,
  date1904: boolean
): Table {
  const info: Sheet = { name, columns: [] }
  const invalid = (issue: Sheet["issue"]) => ({
    info: { ...info, issue },
    rows: [],
    date1904,
  })
  if (missing) return invalid("missing")
  if (sheet["!merges"]?.length) return invalid("merged")
  const byRow = new Map<number, Row>()
  const used = new Set<number>()
  const formats = new Set<string>()
  for (const [address, cell] of Object.entries(sheet)) {
    if (address.startsWith("!") || cell.v === "") continue
    const { r, c } = utils.decode_cell(address)
    if (r < 0 || r >= 1048576 || c < 0 || c >= 16384)
      throw new Error("unsupported")
    if (!byRow.has(r)) byRow.set(r, new Map())
    byRow.get(r)!.set(c, cell)
    used.add(c)
    if (cell.z && cell.z !== "General") formats.add(String(cell.z))
  }
  if (byRow.size < 2) return invalid("empty")
  if (formats.size > 332) return invalid("formats")
  const rows = [...byRow.keys()].sort((a, b) => a - b).map((k) => byRow.get(k)!)
  for (const index of [...used].sort((a, b) => a - b)) {
    const cell = rows[0]!.get(index)
    const title = cell ? display(cell, date1904).trim().slice(0, 120) : ""
    const letter = utils.encode_col(index)
    info.columns.push({ index, label: title ? letter + " · " + title : letter })
  }
  return { info, rows, date1904 }
}

export function load(bytes: Uint8Array) {
  let expanded = 0
  if (bytes[0] === 80 && bytes[1] === 75)
    unzipSync(bytes, {
      filter(entry) {
        expanded += entry.originalSize
        if (expanded > 100 * 1024 * 1024) throw new Error("too large")
        return false
      },
    })
  const { book, sheets } = openWorkbook(bytes, { preserveErrors: "all" })
  const date1904 = !!book.Workbook?.WBProps?.date1904
  return sheets
    .filter((s) => !s.hidden)
    .map((s) => inspect(s.name, book.Sheets[s.name]!, s.missing, date1904))
}

export function group(table: Table, column: number) {
  const groups = new Map<string, Group>()
  const labels = new Map<string, number>()
  for (const row of table.rows.slice(1)) {
    const cell = row.get(column)
    // Group by stored type and value. Display formatting can round two
    // different numbers to identical text.
    const key = cell ? JSON.stringify([cell.t, cell.v]) : ""
    let item = groups.get(key)
    if (!item) {
      if (groups.size === 500) return
      const value = cell ? display(cell, table.date1904) : ""
      labels.set(value, (labels.get(value) ?? 0) + 1)
      const base = Array.from(value.trim())
        .slice(0, 48)
        .join("")
        .replace(/[<>:"/\\|?*\p{Cc}\p{Cf}]/gu, "_")
      const filename =
        String(groups.size + 1).padStart(3, "0") +
        "-" +
        (base || "blank") +
        ".xlsx"
      item = { preview: { value, filename, count: 0 }, rows: [] }
      groups.set(key, item)
    }
    item.rows.push(row)
  }
  // Two formatted cells may look identical. Quote ambiguous text and
  // expose the underlying number when the format hid significant digits.
  for (const { preview, rows } of groups.values()) {
    preview.count = rows.length
    const { value } = preview
    const cell = rows[0]!.get(column)
    if (
      cell?.t === "s" &&
      (value.startsWith('"') ||
        value.trim() !== value ||
        labels.get(value)! > 1)
    )
      preview.value = JSON.stringify(value)
    if (cell?.t === "n" && labels.get(value)! > 1 && value !== String(cell.v))
      preview.value = value + " (" + cell.v + ")"
  }
  return [...groups.values()]
}

export function archive(table: Table, groups: Group[]) {
  const files: Record<string, Uint8Array> = {}
  // Bound repeated header cells and expanded shared strings across all files.
  let textBudget = 16 * 1024 * 1024
  const width = table.info.columns.at(-1)!.index + 1
  const height = groups.reduce((n, g) => n + g.rows.length + 1, 0)
  if (height * width > 2_000_000) return
  for (const { preview, rows } of groups) {
    const data: WorkSheet = {
      "!ref": utils.encode_range(
        { r: 0, c: 0 },
        { r: rows.length, c: width - 1 }
      ),
    }
    for (const [r, row] of [table.rows[0]!, ...rows].entries()) {
      for (const [c, cell] of row) {
        const address = utils.encode_cell({ r, c })
        if (typeof cell.v === "string") {
          // Escape literal OOXML codes so an ID like _x0041_ stays text.
          const v = cell.v.replace(/_(?=x[0-9a-f]{4}_)/gi, "_x005F_")
          textBudget -= v.length
          if (textBudget < 0) return
          // Newer errors have no numeric code the writer can export.
          data[address] = { ...cell, t: "s", v }
        } else data[address] = cell
      }
    }
    const output = {
      SheetNames: ["Data"],
      Sheets: { Data: data },
      Workbook: { WBProps: { date1904: table.date1904 } },
      SSF: { 0: "General" },
    }
    const bytes = writeXlsx(output)
    files[preview.filename] = new Uint8Array(bytes)
  }
  return new Blob([zipSync(files, { level: 0 }).buffer as ArrayBuffer], {
    type: "application/zip",
  })
}
