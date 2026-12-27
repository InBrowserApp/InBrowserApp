import { parseDecimalText } from "@workspace/localized-number"
import { parseCsv } from "@workspace/record-csv/table"

export function label(value: string) {
  return value
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

// Use ten-thousandths to distinguish close coordinates even at large offsets.
function number(value: string, lang: string) {
  const raw = value
    .replaceAll("−", "-")
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (
    parsed.kind === "valid" &&
    /^[+-]?(?:\d{1,9}(?:\.\d{0,4})?|\.\d{1,4})$/.test(parsed.value)
  )
    return Math.round(Number(parsed.value) * 10000) || 0
  return undefined
}

export type Point = {
  x: number
  y: number
  size: number
  name: string
  index: number
}

export function analyze(text: string, lang: string, names: boolean) {
  const limit = { kind: "limit" } as const
  const empty = { kind: "empty" } as const
  if (text.length > 40000) return limit
  if (!text.trim()) return empty
  const rows: { cells: string[]; row: number }[] = []
  try {
    // A decimal comma in every numeric field can outnumber the separators.
    const first = text
      .trimStart()
      .split(/[\r\n]/, 1)[0]!
      .replace(/"[^"]*"/g, "")
    const separator = ["\t", ";"].find((s) => first.split(s).length >= 3)
    const csv = parseCsv(text, "", "utf-8", separator)
    const offset = csv.format.directive ? 2 : 1
    for (const [i, cells] of csv.rows.entries())
      if (!csv.blankRows?.has(i)) rows.push({ cells, row: i + offset })
  } catch {
    return { kind: "format" } as const
  }
  if (!rows.length) return empty
  const first = rows[0]!
  const width = first.cells.length
  if (width !== 3 && width !== 4)
    return { kind: "columns", row: first.row } as const
  const headers = names ? first.cells.map(label) : []
  if (names) {
    if (
      headers.includes("") ||
      headers
        .slice(0, 3)
        .every(
          (s) =>
            number(s, lang) !== undefined ||
            /^[-+−]?[.,]?\p{Nd}[\p{Nd}.,]*$/u.test(s)
        )
    )
      return { kind: "header" } as const
    if (headers.some((s) => [...s].length > 24)) return limit
    rows.shift()
  }
  if (!rows.length) return empty
  if (rows.length > 300) return limit
  const points: Point[] = []
  for (const { cells, row } of rows) {
    const index = points.length
    const name = width === 4 ? label(cells[3] ?? "") : String(index + 1)
    if (cells.length !== width || !name)
      return { kind: "columns", row } as const
    if ([...name].length > 24) return limit
    const [x, y, size] = cells.slice(0, 3).map((v) => number(v, lang))
    if (x === undefined || y === undefined || size === undefined)
      return { kind: "invalid", row } as const
    if (size <= 0) return { kind: "positive", row } as const
    points.push({ x, y, size, name, index })
  }
  return { kind: "valid", points, headers } as const
}

export function axis(values: number[], zero: boolean) {
  let min = Math.min(...values),
    max = Math.max(...values)
  if (zero) {
    min = Math.min(min, 0)
    max = Math.max(max, 0)
  }
  if (min === max) {
    min -= 10000
    max += 10000
  }
  const span = max - min
  return {
    ticks: Array.from({ length: 5 }, (_, i) => min + (span * i) / 4),
    ratio: (value: number) => (value - min) / span,
  }
}

export function sample(header: string, lang: string) {
  const fmt = new Intl.NumberFormat(lang, { useGrouping: false }).format
  const rows =
    "12;3.6;100;A\n18;4.1;400;B\n25;3.9;240;C\n28;4.6;320;D\n35;4.2;160;E\n40;4.7;60;F\n16;3.3;80;G\n31;3.6;200;H"
  return (
    header +
    "\n" +
    rows.replace(/\d+(?:\.\d+)?/g, (value) => fmt(Number(value)))
  )
}
