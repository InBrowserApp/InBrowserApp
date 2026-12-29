/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { readCell } from "@workspace/localized-number/cells"

export const blank = { income: "", preferred: "", shares: "" }
export const example = {
  income: "1200000",
  preferred: "200000",
  shares: "400000",
}
export type Field = keyof typeof blank

// Preserve the difference between amounts at opposite scales before dividing.
const D = Decimal.clone({ precision: 128 })

export function calculate(input: typeof blank, lang: string) {
  const errors: Partial<
    Record<Field, "invalid" | "tooLong" | "nonnegative" | "positive">
  > = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return key === "preferred" ? new D(0) : undefined
    if (text.length > 48) {
      errors[key] = "tooLong"
      return
    }
    const raw = readCell(text, lang)
    const n = raw && new D(raw)
    if (!n || n.sd() > 15) errors[key] = "invalid"
    else if (key === "preferred" && n.lt(0)) errors[key] = "nonnegative"
    else if (key === "shares" && n.lte(0)) errors[key] = "positive"
    else return n
  }
  const income = read("income"),
    preferred = read("preferred"),
    shares = read("shares")
  if (!income || !preferred || !shares) return { errors }
  const available = income.minus(preferred)
  const eps = available.div(shares)
  function format(value: Decimal, perShare: boolean) {
    const rounded =
      perShare && value.abs().gte("0.01")
        ? value.toDecimalPlaces(6)
        : value.toSignificantDigits(15)
    return new Intl.NumberFormat(lang, {
      minimumFractionDigits: perShare ? 2 : 0,
      maximumFractionDigits: 100,
      useGrouping: !perShare,
    }).format(rounded.toFixed() as `${number}`)
  }
  return {
    errors,
    result: { eps: format(eps, true), available: format(available, false) },
  }
}
