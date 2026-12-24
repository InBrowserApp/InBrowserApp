/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const extras = ["down", "fees", "tax"] as const
export const fields = [
  "price",
  "residual",
  "months",
  "rate",
  ...extras,
] as const
export type Field = (typeof fields)[number]
export type Entries = Record<Field, string> & { rateType: "rate" | "factor" }
type Issue =
  | "invalid"
  | "amountError"
  | "positive"
  | "rateError"
  | "termError"
  | "factorError"
  | "tooHigh"
const D = Decimal.clone({ precision: 48 })
const zero = new D(0)

export function calculate(input: Entries, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length > 32
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid" || /[eE]/.test(parsed.value)) {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "months") {
      if (!n.isInteger() || n.lt(1) || n.gt(240)) errors[key] = "termError"
    } else if (key === "rate" && input.rateType === "factor") {
      if (n.lt(0) || n.gt(1) || n.dp() > 8) errors[key] = "factorError"
    } else if (key === "rate" || key === "tax") {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (n.lt(0) || n.gt(1e12) || n.dp() > 2) errors[key] = "amountError"
    else if (key === "price" && n.isZero()) errors[key] = "positive"
    return errors[key] ? undefined : n.abs()
  }
  const price = read("price"),
    residual = read("residual"),
    months = read("months"),
    rate = read("rate")
  const down = read("down") ?? zero,
    fees = read("fees") ?? zero,
    tax = read("tax") ?? zero
  if (!price || !residual || Object.keys(errors).length)
    return { errors, result: null }
  const adjusted = price.plus(fees).minus(down)
  if (residual.gt(adjusted)) errors.residual = "tooHigh"
  if (!months || !rate || errors.residual) return { errors, result: null }

  // Keep the common denominator until the last division for exact half-cent ties.
  const divisor = input.rateType === "rate" ? 2400 : 1
  const loss = adjusted.minus(residual)
  const rentBase = adjusted.plus(residual).times(rate)
  const base = loss.times(divisor).plus(rentBase.times(months))
  const denominator = months.times(divisor).times(100)
  const monthly = base.times(tax.plus(100)).div(denominator).toDecimalPlaces(2)
  const total = monthly.times(months).plus(down)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => currency.format(n.toFixed(2) as `${number}`)
  return {
    errors,
    result: {
      monthly: money(monthly),
      adjusted: money(adjusted),
      depreciation: money(loss.div(months)),
      rent: money(rentBase.div(divisor)),
      monthlyTax: money(base.times(tax).div(denominator)),
      total: money(total),
      effective: money(total.div(months)),
    },
  }
}
