import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
const D = Decimal.clone({ precision: 50 })
export const example = { span: "240", widths: "40 60 40", gap: "" }
export type Field = keyof typeof example

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<Field, "positive" | "invalid" | "nonnegative" | "limit">
  > = {}
  function read(raw: string, key: Field) {
    const value = raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (value.length <= 16 && !/e/i.test(value)) {
      const parsed = parseDecimalText(
        lang === "ar" ? value.replace(".", "٫") : value,
        lang,
        { allowGrouping: false }
      )
      if (parsed.kind === "valid") {
        const n = new D(parsed.value)
        if (n.gt(0) || (key === "gap" && n.isZero())) return n
      }
    }
    errors[key] =
      key === "widths" ? "invalid" : key === "gap" ? "nonnegative" : "positive"
    return undefined
  }
  const span = input.span.trim() ? read(input.span.trim(), "span") : undefined
  const tokens = input.widths.trim().split(/\s+/, 51)
  const widths: Decimal[] = []
  if (tokens.length > 50) errors.widths = "limit"
  else if (tokens[0])
    for (const token of tokens) {
      const width = read(token, "widths")
      if (!width) break
      widths.push(width)
    }
  const single = widths.length === 1 && !errors.widths
  const requested =
    !single && input.gap.trim() ? read(input.gap.trim(), "gap") : undefined
  if (!span || !widths.length || errors.widths || errors.gap)
    return { errors, single }
  const free = span.minus(widths.reduce((sum, w) => sum.plus(w), new D(0)))
  const remainder = free.minus((requested ?? new D(0)).times(widths.length - 1))
  if (remainder.lt(0)) return { errors, single, short: remainder.neg() }
  const margin = requested ? remainder.div(2) : free.div(widths.length + 1)
  const gap = requested ?? margin
  const group = span.minus(margin.times(2))
  let offset = new D(0)
  const marks = widths.map((width, i) => {
    // Use the original widths and a common reference, never rounded marks.
    const left = margin.plus(offset).plus(gap.times(i))
    offset = offset.plus(width)
    return {
      left,
      center: left.plus(width.div(2)),
      right: left.plus(width),
      width,
    }
  })
  return { errors, single, result: { span, marks, margin, group, gap } }
}
