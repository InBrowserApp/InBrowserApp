import Decimal from "decimal.js"
import { serializeCsvRow } from "@workspace/record-csv/table"
import type english from "../messages/en.json"

export const operations = ["count", "sum", "average", "min", "max"] as const
export type Options = {
  row: number
  column: number
  measure: number
  operation: (typeof operations)[number]
  decimal: string
}
const Exact = Decimal.clone({ precision: 64 })
const one = new Exact(1)
type Bucket = { value: Decimal; count: number }
type Group = Map<string | null, Bucket>

export function headers(records: string[][]) {
  const names = records[0]!.map((s) => s.trim())
  return records.length > 1 &&
    !names.includes("") &&
    new Set(names).size === names.length
    ? names
    : null
}

export function pivot(
  records: string[][],
  names: string[],
  { row, column, measure, operation, decimal }: Options,
  m: typeof english
) {
  const label = (s: string) => (s.trim() ? s : "")
  const rows = new Map<string, Group>()
  const columns = new Set<string>()
  const totals: Group = new Map()
  function add(group: Group, key: string | null, n: Decimal) {
    const bucket = group.get(key)
    if (!bucket) {
      group.set(key, { value: n, count: 1 })
      return
    }
    bucket.count++
    if (operation === "min") bucket.value = Exact.min(bucket.value, n)
    else if (operation === "max") bucket.value = Exact.max(bucket.value, n)
    else if (operation !== "count") bucket.value = bucket.value.plus(n)
  }
  const numeric =
    decimal === "." ? /^[+-]?(?:\d+\.?\d*|\.\d+)$/ : /^[+-]?(?:\d+,?\d*|,\d+)$/
  for (let i = 1; i < records.length; i++) {
    const cells = records[i]!
    const key = label(cells[row]!)
    const col = column < 0 ? null : label(cells[column]!)
    let group = rows.get(key)
    if (!group) {
      group = new Map()
      rows.set(key, group)
    }
    if (col !== null) columns.add(col)
    if (columns.size > 100 || (rows.size + 2) * (columns.size + 2) > 5000)
      return { error: "wide" } as const
    let n = one
    if (operation !== "count") {
      const raw = cells[measure]!.trim()
      if (!raw) continue
      if (raw.length > 24 || !numeric.test(raw))
        return { error: "number", record: i + 1 } as const
      n = new Exact(raw.replace(",", "."))
    }
    if (col !== null) {
      add(group, col, n)
      add(totals, col, n)
    }
    add(group, null, n)
    add(totals, null, n)
  }
  function format(bucket?: Bucket) {
    if (!bucket) return ""
    if (operation === "count") return String(bucket.count)
    const result =
      operation === "average"
        ? bucket.value.div(bucket.count).toSignificantDigits(12)
        : bucket.value
    return result.toFixed().replace(".", decimal)
  }
  function unique(label: string, keys: Map<string, Group> | Set<string>) {
    while (keys.has(label)) label += "*"
    return label
  }
  const summary =
    operation === "count" ? m.count : m[operation] + " · " + names[measure]
  const top =
    column < 0
      ? [names[row]!, summary]
      : [
          names[row] + " / " + names[column],
          ...[...columns].map((k) => k || unique(m.blank, columns)),
          unique(m.total, columns),
        ]
  const blank = unique(m.blank, rows)
  function line(label: string, group: Group) {
    return [
      label,
      ...[...columns].map((c) => format(group.get(c))),
      format(group.get(null)),
    ]
  }
  return {
    summary,
    table: [
      top,
      ...[...rows].map(([k, g]) => line(k || blank, g)),
      line(unique(m.total, rows), totals),
    ],
  }
}

export function exportsFor(table: string[][]) {
  let warning = false
  const safe = table.map((row, r) =>
    row.map((cell, c) => {
      if (r && c) return cell
      return cell.replace(
        // oxlint-disable-next-line no-control-regex -- Ignore invisible controls before spreadsheet formulas.
        /(^|[\t\r\n])(?=[\p{Z}\p{Cf}\x00-\x08\x0B\x0C\x0E-\x1F]*[=+@\-＝＋＠－])/gu,
        (_, prefix: string) => {
          warning = true
          return prefix + "'"
        }
      )
    })
  )
  const serialize = (separator: string) =>
    safe.map((row) => serializeCsvRow(row, separator)).join("\r\n")
  return { warning, tsv: serialize("\t"), csv: serialize(",") }
}
