import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 50 })
export const methods = {
  annual: ["rate", "years"],
  index: ["start", "end"],
} as const
export type Method = keyof typeof methods
export type Field = "amount" | (typeof methods)[Method][number]
type ErrorKey = "positive" | "invalid" | "rateError" | "yearsError"

export function calculate(
  input: Record<Field, string>,
  method: Method,
  lang: string
) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(field: Field) {
    const raw = input[field].trim()
    if (!raw) return null
    const text = raw
      .replaceAll("−", "-")
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
      .replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0xe50))
    const parsed =
      text.length <= 20 && !/e/i.test(text)
        ? parseDecimalText(text, lang, { allowGrouping: false })
        : null
    if (parsed?.kind !== "valid") {
      errors[field] = "invalid"
      return null
    }
    const value = new D(parsed.value)
    if (field === "rate") {
      if (value.lte(-100)) errors[field] = "rateError"
    } else if (field === "years") {
      if (!value.isInteger() || value.lt(1) || value.gt(100))
        errors[field] = "yearsError"
    } else if (value.lte(0)) errors[field] = "positive"
    return value
  }
  const amount = read("amount")
  const [first, second] = methods[method]
  const a = read(first)
  const b = read(second)
  if (!amount || !a || !b || Object.keys(errors).length)
    return { errors, result: null }

  // Keep the two indices separate until after multiplication to preserve half cents.
  const start = method === "annual" ? new D(1) : a
  const end = method === "annual" ? a.div(100).plus(1).pow(b) : b
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  function format(value: Decimal) {
    if (value.gte("1e15") || value.lt("0.005")) return value.toExponential(5)
    return money.format(value.toFixed(2) as `${number}`)
  }
  const delta = end.minus(start).div(start)
  const change =
    delta.abs().gte("1e13") || (!delta.isZero() && delta.abs().lt("1e-6"))
      ? delta.times(100).toExponential(5) + "%"
      : new Intl.NumberFormat(lang, {
          style: "percent",
          maximumFractionDigits: 4,
        }).format(delta.toString() as `${number}`)
  return {
    errors,
    result: {
      cost: format(amount.times(end).div(start)),
      power: format(amount.times(start).div(end)),
      change: delta.lte("-0.9999995") ? "≈ " + change : change,
    },
  }
}
