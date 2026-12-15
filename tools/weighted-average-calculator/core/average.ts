import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

function splitRow(row: string) {
  // A tab or semicolon preserves spaces inside formatted spreadsheet cells.
  const columns = row.split(/[\t;؛]/)
  if (columns.length > 1) return columns

  const cells: string[] = []
  for (const token of row.trim().split(/[ 　]+/u)) {
    const last = cells.at(-1)
    if (last === "%" || (token === "%" && last && !last.includes("%"))) {
      cells[cells.length - 1] += token
    } else {
      cells.push(token)
    }
  }
  return cells
}

export function weightedAverage(input: string, lang: string) {
  const group = new Intl.NumberFormat(lang)
    .formatToParts(10000)
    .find((part) => part.type === "group")!.value
  function number(text: string) {
    // A percentage label denotes points, so 40% and 40 have the same weight.
    const cell = text.trim().replace(/^%|%$/u, "")
    const normalized = group.trim()
      ? cell
      : cell.replace(/[ \u00a0\u2009\u202f]/g, group)
    const parsed = parseDecimalText(normalized, lang)
    return parsed.kind === "valid" ? new Decimal(parsed.value) : null
  }

  const pairs: [Decimal, Decimal][] = []
  let high = 0
  let low = 0
  const text = input
    .replace(/\p{Bidi_Control}/gu, "")
    .replace(/[０-９．，％；]/g, (ch) => ch.normalize("NFKC"))
    .replaceAll("−", "-")
    .replaceAll("٪", "%")
  for (const [index, row] of text.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    const line = index + 1
    const cells = splitRow(row)
    if (cells.length !== 2) return { kind: "invalid", line } as const
    const value = number(cells[0]!)
    const weight = number(cells[1]!)
    if (!value || !weight) return { kind: "invalid", line } as const
    if (weight.lt(0)) return { kind: "negative", line } as const
    pairs.push([value, weight])
    for (const n of [value, weight]) {
      high = Math.max(high, n.e)
      low = Math.min(low, n.e - n.precision() + 1)
    }
  }
  if (!pairs.length) return { kind: "empty" } as const

  // Keep products and sums exact even when large positive and negative values cancel.
  const Working = Decimal.clone({
    precision: Math.max(40, 2 * (high - low + 1) + String(pairs.length).length),
  })
  let sum = new Working(0)
  let total = new Working(0)
  for (const [value, weight] of pairs) {
    sum = sum.plus(new Working(value).times(weight))
    total = total.plus(weight)
  }
  if (total.isZero()) return { kind: "zero" } as const
  return {
    kind: "valid",
    average: sum.div(total),
    sum,
    total,
    count: pairs.length,
  } as const
}

export function formatResult(value: Decimal, lang: string) {
  if (value.e < -6 || value.e > 20)
    return value.toSignificantDigits(15).toString()
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: Math.max(15, value.e + 1),
  })
  return (format.format as (value: string | number) => string)(value.toString())
}
