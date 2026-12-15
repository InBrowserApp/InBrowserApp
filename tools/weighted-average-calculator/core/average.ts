import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

function number(text: string, lang: string) {
  // A percentage label denotes points, so 40% and 40 have the same weight.
  const cell = text.trim().replace(/^%|%$/u, "")
  const parsed = parseDecimalText(cell, lang)
  return parsed.kind === "valid" ? new Decimal(parsed.value) : null
}

export function weightedAverage(input: string, lang: string) {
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
    // Keep grouped numbers intact when pasting spreadsheet cells.
    const cells = /[\t;؛]/.test(row)
      ? row.split(/[\t;؛]/)
      : row
          .trim()
          .split(/[ 　]+/)
          .filter((cell) => cell !== "%")
    if (cells.length !== 2) return { kind: "invalid", line } as const
    const value = number(cells[0]!, lang)
    const weight = number(cells[1]!, lang)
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
