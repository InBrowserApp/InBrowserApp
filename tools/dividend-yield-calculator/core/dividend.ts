/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const periods = { annual: 1, semiannual: 2, quarterly: 4, monthly: 12 }
export const fields = [
  "price",
  "dividend",
  "frequency",
  "shares",
  "tax",
] as const
type Field = Exclude<(typeof fields)[number], "frequency">
export type Entries = Record<Field, string> & {
  frequency: keyof typeof periods
}
type Issue = "priceError" | "amountError" | "taxError"

export function calculate(input: Entries, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(k: Field) {
    const raw = input[k].trim()
    if (!raw) return k === "tax" ? new D(0) : null
    const pattern =
      k === "tax"
        ? /^\+?\d{1,12}(?:\.\d{0,4})?$/
        : /^\+?\d{1,12}(?:\.\d{0,6})?$/
    const parsed =
      raw.length > 24
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind === "valid" && pattern.test(parsed.value)) {
      const n = new D(parsed.value)
      if (k === "tax" ? n.lte(100) : k !== "price" || n.gt(0)) return n
    }
    errors[k] =
      k === "tax" ? "taxError" : k === "price" ? "priceError" : "amountError"
    return null
  }
  const price = read("price"),
    dividend = read("dividend"),
    shares = read("shares"),
    tax = read("tax")
  if (!price || !dividend || !tax || errors.shares)
    return { errors, result: null }

  const annual = dividend.times(periods[input.frequency])
  const rate = annual.div(price)
  const withheld = tax.div(100)
  const keep = new D(1).minus(withheld)
  const gross = shares?.times(annual)
  const format = (
    n: Decimal,
    style: "decimal" | "percent" = "decimal",
    digits = 2
  ) =>
    new Intl.NumberFormat(lang, {
      style,
      minimumFractionDigits: 2,
      maximumFractionDigits: digits,
      notation:
        !n.isZero() &&
        n.lt(style === "percent" ? "0.0000005" : "0.005") &&
        digits !== 6
          ? "scientific"
          : "standard",
    }).format(n.toFixed() as `${number}`)
  return {
    errors,
    result: {
      yield: format(rate, "percent", 4),
      perShare: format(annual, "decimal", 6),
      netYield: format(rate.times(keep), "percent", 4),
      gross: gross && format(gross),
      withheld: gross && format(gross.times(withheld)),
      net: gross && format(gross.times(keep)),
      payment: shares && format(shares.times(dividend).times(keep)),
    },
  }
}
