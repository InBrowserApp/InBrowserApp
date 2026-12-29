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

export function calculate(input: typeof blank, lang: string, editing?: Field) {
  const errors: Partial<
    Record<Field, "invalid" | "tooLong" | "nonnegative" | "positive">
  > = {}
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return key === "preferred" ? new D(0) : undefined
    if (editing === key && /^[+−－＋-]?[.,٫．，]?$/.test(text)) return
    if (text.length > 48) {
      errors[key] = "tooLong"
      return
    }
    const raw = readCell(text, lang)
    const n = raw && new D(raw)
    if (!n || n.sd() > 15) errors[key] = "invalid"
    else if (key === "preferred" && n.lt(0)) errors[key] = "nonnegative"
    else if (key === "shares" && editing === key && n.isZero()) return
    else if (key === "shares" && n.lte(0)) errors[key] = "positive"
    else return n
    return undefined
  }
  const income = read("income"),
    preferred = read("preferred"),
    shares = read("shares")
  if (!income || !preferred || !shares) return { errors }
  const available = income.minus(preferred)
  const eps = available.div(shares)
  function format(value: Decimal, options: Intl.NumberFormatOptions) {
    return new Intl.NumberFormat(lang, options).format(
      value.toFixed() as `${number}`
    )
  }
  const precision =
    !eps.isZero() && eps.abs().lt("0.01")
      ? { maximumSignificantDigits: 15 }
      : { minimumFractionDigits: 2, maximumFractionDigits: 6 }
  return {
    errors,
    result: {
      eps: format(eps, { useGrouping: false, ...precision }),
      available: format(available, { maximumFractionDigits: 100 }),
    },
  }
}
