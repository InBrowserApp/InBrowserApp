import { parseCsv } from "@workspace/record-csv/table"
import { parseDecimalText } from "@workspace/localized-number"

export const delimiters = { auto: "", tab: "\t", semi: ";", comma: "," }
export type Options = {
  groups: boolean
  header: boolean
  delimiter: keyof typeof delimiters
}
export const modes = ["value", "share", "name"] as const
export type Mode = (typeof modes)[number]

export function label(text: string) {
  return text
    .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .normalize()
}

function amount(raw: string, lang: string) {
  const parsed = parseDecimalText(
    raw.replace(/[０-９．，＋]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (
    parsed.kind !== "valid" ||
    !/^\+?\d{1,9}(?:\.\d{0,4})?$/.test(parsed.value)
  )
    return 0
  // All 200 rows still sum exactly in ten-thousandths.
  return Math.round(Number(parsed.value) * 10000)
}

function read(text: string, options: Options) {
  let separator = delimiters[options.delimiter]
  if (!separator && !/^\uFEFF?sep=/i.test(text)) {
    // A missing cell or the wrong group setting must not turn decimal
    // commas into column breaks. Check the shape after parsing.
    const unquoted = text.replace(/"[^"]*"/g, "x")
    if (unquoted.includes("\t")) separator = "\t"
    // A semicolon before a numeric final column outweighs punctuation in names.
    else if (
      /;[^\S\r\n]*[+＋−－-]?[\p{Nd}.,，．٫]+[^\S\r\n]*$/mu.test(unquoted)
    )
      separator = ";"
    // Otherwise let the CSV reader weigh punctuation across records.
  }
  return parseCsv(text, "", "utf-8", separator || undefined)
}

export function analyze(text: string, lang: string, options: Options) {
  const empty = { kind: "empty" } as const
  const limit = { kind: "limit" } as const
  if (!text.trim()) return empty
  if (text.length > 40000) return limit
  let csv
  try {
    csv = read(text, options)
  } catch {
    return { kind: "format" } as const
  }
  const groups = new Map<string, Map<string, number>>()
  let header = options.header
  let count = 0
  for (const [i, cells] of csv.rows.entries()) {
    if (csv.blankRows?.has(i)) continue
    const row = i + (csv.format.directive ? 2 : 1)
    if (cells.length !== (options.groups ? 3 : 2))
      return { kind: "shape", row } as const
    if (header) {
      header = false
      continue
    }
    if (++count > 200) return limit
    const names = cells.slice(0, -1).map(label)
    if (names.some((name) => !name || [...name].length > 32))
      return { kind: "names", row } as const
    const value = amount(cells.at(-1)!, lang)
    if (!value) return { kind: "invalid", row } as const
    const group = options.groups ? names[0]! : ""
    const name = names.at(-1)!
    const items = groups.get(group) ?? new Map<string, number>()
    items.set(name, (items.get(name) ?? 0) + value)
    groups.set(group, items)
  }
  if (!groups.size) return empty
  if (groups.size > 12) return limit
  const sorted = Array.from(groups, ([name, values]) => {
    const items = Array.from(values, ([name, value]) => ({ name, value })).sort(
      descending
    )
    return { name, items, value: sum(items) }
  }).sort(descending)
  return {
    kind: "valid",
    groups: sorted,
    total: sum(sorted),
    grouped: options.groups,
  } as const
}
export type Data = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
type Weighted = { value: number }
function sum(rows: Weighted[]) {
  return rows.reduce((total, row) => total + row.value, 0)
}
function descending(a: Weighted, b: Weighted) {
  return b.value - a.value
}

type Box = { x: number; y: number; width: number; height: number }
// Bisect along the longer edge, choosing the prefix nearest half the weight.
// Each child gets its exact share of the area, with no padding for labels.
export function tile<T extends Weighted>(
  rows: T[],
  box: Box
): { row: T; box: Box }[] {
  if (rows.length === 1) return [{ row: rows[0]!, box }]
  const total = sum(rows)
  let cut = 1,
    left = rows[0]!.value
  while (cut < rows.length - 1) {
    const next = left + rows[cut]!.value
    if (Math.abs(total - 2 * next) >= Math.abs(total - 2 * left)) break
    left = next
    cut++
  }
  const wide = box.width >= box.height
  const side = wide ? "width" : "height",
    origin = wide ? "x" : "y"
  const span = (box[side] * left) / total
  const first = { ...box, [side]: span }
  const second = {
    ...box,
    [origin]: box[origin] + span,
    [side]: (box[side] * (total - left)) / total,
  }
  return [...tile(rows.slice(0, cut), first), ...tile(rows.slice(cut), second)]
}
