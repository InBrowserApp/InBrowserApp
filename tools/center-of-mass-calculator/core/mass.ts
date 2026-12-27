import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

function read(cell: string, lang: string) {
  if (cell.length > 64) return null
  const parsed = parseDecimalText(cell, lang, { allowGrouping: false })
  return parsed.kind === "valid" ? new Decimal(parsed.value) : null
}

export function calculate(input: string, lang: string) {
  if (input.length > 100000) return { kind: "large" } as const
  const rows: Decimal[][] = []
  let high = 0,
    low = 0
  const text = input
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    .replaceAll("−", "-")
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
  for (const [i, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    if (rows.length === 1000) return { kind: "large" } as const
    // Do not collapse empty spreadsheet cells into adjacent coordinates.
    const cells = row.split("\t").flatMap((cell) => cell.trim().split(/[ 　]+/))
    const line = i + 1
    if (
      cells.length < 2 ||
      cells.length > 4 ||
      (rows.length && rows[0]!.length !== cells.length)
    )
      return { kind: "invalid", line } as const
    const numbers = cells.map((value) => read(value, lang))
    if (!numbers.every((n) => n !== null))
      return { kind: "invalid", line } as const
    if (numbers[0]!.lte(0)) return { kind: "positive", line } as const
    rows.push(numbers)
    for (const n of numbers) {
      high = Math.max(high, n.e)
      low = Math.min(low, n.e - n.precision() + 1)
    }
  }
  if (!rows.length) return { kind: "empty" } as const
  // Allow all digits of products and four carry digits for 1000 rows, even under cancellation.
  const D = Decimal.clone({ precision: Math.max(40, 2 * (high - low + 1) + 4) })
  let total = new D(0)
  const moments = rows[0]!.slice(1).map(() => new D(0))
  for (const row of rows) {
    const mass = new D(row[0]!)
    total = total.plus(mass)
    moments.forEach((sum, j) => {
      moments[j] = sum.plus(mass.times(row[j + 1]!))
    })
  }
  const center = moments.map((value) => value.div(total))
  return { kind: "valid", rows, total, center } as const
}

export function format(
  n: Decimal,
  lang: string,
  rows: Decimal[][],
  column: number
) {
  // Keep extra places for offsets smaller than the leading digits of a position.
  const digits = Math.max(
    15,
    ...rows.map((row) => row[column]!.precision() + 2)
  )
  const rounded = n.toSignificantDigits(digits)
  if (rounded.e < -6 || rounded.e > 20 || rounded.decimalPlaces() > 20)
    return rounded.toString()
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 20,
  })
  return (format.format as (v: string | number) => string)(rounded.toString())
}
