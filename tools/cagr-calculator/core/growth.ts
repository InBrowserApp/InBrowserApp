import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

// Keep enough precision for a one-unit change between 20-digit balances
// annualized over a long period.
const Amount = Decimal.clone({ precision: 64 })
export const fields = ["start", "end", "years", "months"] as const
export type Field = (typeof fields)[number]

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<
    Record<Field, "invalid" | "startError" | "endError" | "timeError">
  > = {}
  function read(field: Field) {
    const text = input[field].trim().replaceAll("−", "-")
    if (!text) return null
    const parsed =
      text.length <= 20 && !/[eE]/.test(text)
        ? parseDecimalText(text, lang)
        : null
    if (parsed?.kind !== "valid") {
      errors[field] = "invalid"
      return null
    }
    const n = new Amount(parsed.value)
    if (field === "start" && n.lte(0)) errors.start = "startError"
    if (field === "end" && n.lt(0)) errors.end = "endError"
    if (
      (field === "years" || field === "months") &&
      (!n.isInteger() || n.lt(0))
    )
      errors[field] = "timeError"
    return n
  }
  const start = read("start")
  const end = read("end")
  const years = read("years")
  const months = read("months")
  const duration = (years ?? new Amount(0)).times(12).plus(months ?? 0)
  if (
    (years || months) &&
    duration.isZero() &&
    !errors.years &&
    !errors.months
  ) {
    errors[months ? "months" : "years"] = "timeError"
  }
  if (!start || !end || duration.isZero() || Object.keys(errors).length)
    return { errors, result: null }
  const ratio = end.div(start)
  const annual = ratio.pow(new Amount(12).div(duration))
  return {
    errors,
    result: {
      annual: percentage(annual, lang),
      total: percentage(ratio, lang),
    },
  }
}

function percentage(factor: Decimal, lang: string) {
  const percent = factor.minus(1).times(100)
  const scientific =
    percent.abs().gte("1e10") ||
    (!percent.isZero() && percent.abs().lt("0.0001"))
  const rounded = scientific
    ? percent.toSignificantDigits(7)
    : percent.toDecimalPlaces(4)
  const formatter = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
    useGrouping: false,
  })
  const text = scientific
    ? rounded.toExponential() + "%"
    : (formatter.format as (n: string | number) => string)(
        rounded.div(100).toString()
      )
  // A small positive ending value may round to an apparent total loss.
  const approximate =
    !rounded.eq(percent) || (rounded.eq(-100) && !factor.isZero())
  return { text, display: approximate ? "≈ " + text : text }
}
