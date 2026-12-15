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
  const formatter = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 4,
    useGrouping: false,
  })
  const ratio = end.div(start)
  const annual = ratio.pow(new Amount(12).div(duration))
  return {
    errors,
    result: {
      annual: percentage(annual, formatter),
      total: percentage(ratio, formatter),
    },
  }
}

function percentage(factor: Decimal, formatter: Intl.NumberFormat) {
  const percent = factor.minus(1).times(100)
  const scientific =
    percent.abs().gte("1e10") ||
    (!percent.isZero() && percent.abs().lt("0.0001"))
  const rounded = scientific
    ? percent.toSignificantDigits(7)
    : percent.toDecimalPlaces(4)
  const text = scientific
    ? scientificPercent(rounded, formatter)
    : formatter.format(rounded.div(100).toNumber())
  // Ignore root calculation noise, but mark changes where subtracting
  // one loses the starting value or a tiny positive ending balance.
  const approximate =
    !rounded.eq(percent.toSignificantDigits(50)) ||
    factor.gte("1e64") ||
    (rounded.eq(-100) && !factor.isZero())
  return { text, display: approximate ? "≈ " + text : text }
}

// The full exponent can exceed the finite range of a JavaScript number.
function scientificPercent(value: Decimal, formatter: Intl.NumberFormat) {
  const [mantissa, exponent] = value.abs().toExponential().split("e")
  const digits = Number(mantissa).toLocaleString(
    formatter.resolvedOptions().locale,
    {
      maximumSignificantDigits: 7,
    }
  )
  return formatter
    .formatToParts(value.isNegative() ? -0.01 : 0.01)
    .map((part) =>
      part.type === "integer" ? digits + "e" + exponent : part.value
    )
    .join("")
}
