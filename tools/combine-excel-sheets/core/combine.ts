import { unzipSync } from "fflate"
import { SSF, utils, type WorkSheet, type CellObject } from "xlsx"
import { openWorkbook } from "@tool/excel-workbook-splitter/reader"
import { writeXlsx } from "@workspace/spreadsheet-conversion"
import { layout, type Sheet } from "./layout"

type Row = Map<number, CellObject>
type Table = { info: Sheet; columns: Map<number, string>; data: Row[] }

function inspect(
  name: string,
  sheet: WorkSheet,
  missing: number,
  date1904: boolean
): Table {
  const info: Sheet = { name, headers: [], sample: new Map(), rows: 0 }
  const invalid = (issue: Sheet["issue"]) => ({
    info: { ...info, issue },
    columns: new Map<number, string>(),
    data: [],
  })
  if (missing) return invalid("missing")
  if (sheet["!merges"]?.length) return invalid("merged")
  const rows = new Map<number, Row>()
  const used = new Set<number>()
  for (const address of Object.keys(sheet)) {
    if (address.startsWith("!")) continue
    const cell: CellObject = sheet[address]
    if (cell.v === "") continue
    const { r, c } = utils.decode_cell(address)
    if (r < 0 || r >= 1048576 || c < 0 || c >= 16384)
      throw new Error("unsupported")
    if (!rows.has(r)) rows.set(r, new Map())
    rows.get(r)!.set(c, cell)
    used.add(c)
  }
  if (rows.size < 2) return invalid("empty")
  const columns = new Map<number, string>()
  const [heading, ...data] = [...rows.keys()]
    .sort((a, b) => a - b)
    .map((r) => rows.get(r)!)
  const names = new Set<string>()
  for (const c of [...used].sort((a, b) => a - b)) {
    const cell = heading!.get(c)
    const title = cell?.t === "s" ? String(cell.v).trim() : ""
    if (!title || names.has(title)) return invalid("header")
    names.add(title)
    columns.set(c, title)
    const first = data[0]!.get(c)
    if (first)
      info.sample.set(
        title,
        first.t === "n" && first.z
          ? SSF.format(first.z, first.v, { date1904 })
          : utils.format_cell({ ...first })
      )
  }
  info.headers = [...names]
  info.rows = data.length
  return { info, columns, data }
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
  const { book, sheets } = openWorkbook(bytes, { preserveErrors: true })
  const date1904 = !!book.Workbook?.WBProps?.date1904
  const tables = sheets
    .filter((s) => !s.hidden)
    .map((s) => inspect(s.name, book.Sheets[s.name]!, s.missing, date1904))
  return { tables, date1904 }
}

// Escape literal OOXML character codes so a header like _x0041_ stays distinct from A.
function literal(value: string) {
  return value.replace(/_(?=x[0-9a-f]{4}_)/gi, "_x005F_")
}

export function combine(
  loaded: ReturnType<typeof load>,
  names: string[],
  source: boolean
) {
  const selected = new Set(names)
  const tables = loaded.tables.filter(
    (t) => selected.has(t.info.name) && !t.info.issue
  )
  const { headers, rows, limit } = layout(
    tables.map((t) => t.info),
    source
  )
  if (tables.length < 2 || limit) return { error: "limit" } as const
  const columns = new Map(
    headers.map((title, c) => [title, utils.encode_col(c)])
  )
  const labels = headers.map(literal)
  const output: WorkSheet = utils.aoa_to_sheet([labels])
  const formats = new Set<string>()
  // Shared strings in a compact input file are written inline for every occurrence.
  let textBudget = 16 * 1024 * 1024 - labels.reduce((n, h) => n + h.length, 0)
  let n = 1
  for (const { info, columns: original, data } of tables) {
    const tabName = literal(info.name)
    if (source) textBudget -= tabName.length * data.length
    for (const row of data) {
      n++
      if (source) output["A" + n] = { t: "s", v: tabName }
      for (const [c, cell] of row) {
        if (cell.z && cell.z !== "General") formats.add(String(cell.z))
        if (formats.size > 332) return { error: "formats" } as const
        const key = columns.get(original.get(c)!)! + n
        if (typeof cell.v === "string") {
          const v = literal(cell.v)
          textBudget -= v.length
          output[key] = { ...cell, v }
        } else output[key] = cell
        if (textBudget < 0) return { error: "limit" } as const
      }
    }
  }
  output["!ref"] = utils.encode_range(
    { r: 0, c: 0 },
    { r: rows, c: headers.length - 1 }
  )
  const book = {
    SheetNames: ["Combined"],
    Sheets: { Combined: output },
    Workbook: { WBProps: { date1904: loaded.date1904 } },
    SSF: { 0: "General" },
  }
  return {
    blob: new Blob([writeXlsx(book)], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    }),
  }
}
