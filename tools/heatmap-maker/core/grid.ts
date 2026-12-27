import { parseCsv } from "@workspace/record-csv/table"
import { parseDecimalText } from "@workspace/localized-number"

export const delimiters = { auto: "", tab: "\t", semi: ";", comma: "," }
export type Options = {
  columns: boolean
  rows: boolean
  delimiter: keyof typeof delimiters
}
export const modes = ["global", "row", "column", "zero"] as const
export type Mode = (typeof modes)[number]
export type Value = number | null

export const sampleRows =
  "A;12;;0;4;10\nB;-4;3;7;9;5\nC;6;8;12;2;-2\nD;1;6;3;-8;-3\nE;8;11;4;6;12"

export function label(text: string) {
  return text
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

export function analyze(
  text: string,
  lang: string,
  { columns, rows, delimiter }: Options
) {
  const limit = { kind: "limit" } as const
  const shape = { kind: "shape" } as const
  const empty = { kind: "empty" } as const
  if (text.length > 40000) return limit
  if (!text.trim()) return empty
  const records: { cells: string[]; row: number }[] = []
  try {
    let separator = delimiters[delimiter]
    if (!separator && !/^\uFEFF?sep=/i.test(text)) {
      // Prefer tabs and semicolons over decimal commas only if all
      // records agree. A separator in a header can be part of its name.
      const lines = text
        .replace(/"[^"]*"/g, "x")
        .split(/[\r\n]+/)
        .filter(Boolean)
      separator =
        ["\t", ";"].find((sep) => {
          const width = lines[0]!.split(sep).length
          return (
            width > 1 && lines.every((line) => line.split(sep).length === width)
          )
        }) ?? ""
    }
    const csv = parseCsv(text, "", "utf-8", separator || undefined)
    // A blank record is a missing cell in a single-column spreadsheet.
    const single = !rows && csv.rows.every((cells) => cells.length === 1)
    const start = csv.format.directive ? 2 : 1
    for (const [i, cells] of csv.rows.entries()) {
      if (single || !csv.blankRows?.has(i))
        records.push({ cells, row: i + start })
    }
  } catch {
    return { kind: "format" } as const
  }
  if (!records.length) return empty
  const top = columns ? records.shift()!.cells : null
  const left = Number(rows)
  const width = (top ?? records[0]!.cells).length - left
  if (
    !width ||
    !records.length ||
    records.some((r) => r.cells.length !== width + left)
  )
    return shape
  if (width > 24 || records.length > 24) return limit
  const fmt = new Intl.NumberFormat(lang).format
  const horizontal = Array.from({ length: width }, (_, i) =>
    top ? label(top[i + left]!) : fmt(i + 1)
  )
  const vertical = records.map(({ cells }, i) =>
    rows ? label(cells[0]!) : fmt(i + 1)
  )
  const corner = rows && top ? label(top[0]!) : ""
  if (
    [...corner].length > 24 ||
    [...horizontal, ...vertical].some((s) => !s || [...s].length > 24)
  )
    return { kind: "labels" } as const

  const grid: Value[][] = []
  for (const { cells, row } of records) {
    const values: Value[] = []
    for (let col = left; col < cells.length; col++) {
      const raw = cells[col]!.trim()
        .replaceAll("−", "-")
        .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
      if (!raw) {
        values.push(null)
        continue
      }
      const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
      if (
        parsed.kind !== "valid" ||
        !/^[-+]?(?:\d{1,9}(?:\.\d{0,4})?|\.\d{1,4})$/.test(parsed.value)
      )
        return { kind: "invalid", row, column: col + 1 } as const
      values.push(Math.round(Number(parsed.value) * 10000) || 0)
    }
    grid.push(values)
  }
  const range = limits(grid.flat())
  if (!range) return empty
  return {
    kind: "valid",
    grid,
    horizontal,
    vertical,
    low: range[0],
    high: range[1],
    corner,
  } as const
}
export type Grid = Extract<ReturnType<typeof analyze>, { kind: "valid" }>

function limits(values: Value[]) {
  const nums = values.filter((v) => v !== null)
  if (!nums.length) return undefined
  return [Math.min(...nums), Math.max(...nums)] as const
}

export function scale(data: Grid, mode: Mode) {
  const { grid, low, high } = data
  const bound = Math.max(Math.abs(low), Math.abs(high))
  const global =
    mode === "zero" ? ([-bound, bound] as const) : ([low, high] as const)
  const ranges =
    mode === "row"
      ? grid.map(limits)
      : mode === "column"
        ? data.horizontal.map((_, i) => limits(grid.map((row) => row[i]!)))
        : []
  const levels = grid.map((row, i) =>
    row.map((value, j) => {
      if (value === null) return null
      const [min, max] = ranges[mode === "row" ? i : j] ?? global
      return min === max ? 0.5 : (value - min) / (max - min)
    })
  )
  return { levels, global }
}

export function paint(level: number, diverging: boolean) {
  const blue = [13, 66, 131]
  const light = diverging ? [249, 247, 239] : [237, 247, 255]
  const end = diverging && level < 0.5 ? [166, 63, 5] : blue
  const t = diverging ? Math.abs(2 * level - 1) : level
  const rgb = light.map((c, i) => Math.round(c + (end[i]! - c) * t))
  const linear = rgb.map((c) =>
    c / 255 <= 0.04045 ? c / 3294.6 : ((c / 255 + 0.055) / 1.055) ** 2.4
  )
  const luminance =
    0.2126 * linear[0]! + 0.7152 * linear[1]! + 0.0722 * linear[2]!
  return {
    fill: "rgb(" + rgb.join(",") + ")",
    ink: luminance > 0.179 ? "black" : "white",
  }
}
