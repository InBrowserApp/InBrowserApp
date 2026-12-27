/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

const D = Decimal.clone({ precision: 80 })
export const example = {
  spend: "12000",
  customers: "60",
  mrr: "3000",
  margin: "80",
}
export type Field = keyof typeof example

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<
    Record<Field, "amountError" | "countError" | "marginError">
  > = {}
  function read(key: Field) {
    const raw = input[key]
      .trim()
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    if (!raw) return
    const margin = key === "margin"
    const count = key === "customers"
    if (raw.length <= 24 && !/e/i.test(raw)) {
      const parsed = parseDecimalText(
        margin ? raw.replace(/^[%٪]|[%٪]$/, "") : raw,
        lang
      )
      if (parsed.kind === "valid") {
        const n = new D(parsed.value)
        if (
          count ? n.isInteger() && n.gt(0) : n.gte(0) && (!margin || n.lte(100))
        )
          return n.abs()
      }
    }
    errors[key] = count ? "countError" : margin ? "marginError" : "amountError"
    return undefined
  }
  function format(n: Decimal, money = true) {
    // Preserve small positive costs and fractions of a month.
    const digits =
      n.lt(0.01) && !n.isZero()
        ? { maximumSignificantDigits: 4 }
        : { maximumFractionDigits: 2, minimumFractionDigits: money ? 2 : 0 }
    return new Intl.NumberFormat(lang, digits).format(
      n.toFixed() as `${number}`
    )
  }
  const spend = read("spend"),
    customers = read("customers"),
    mrr = read("mrr"),
    margin = read("margin")
  if (!spend || !customers) return { errors }
  const cac = format(spend.div(customers))
  if (!mrr || !margin) return { errors, cac }
  const gross = mrr.mul(margin).div(100)
  const profit = format(gross.div(customers))
  // The same customer count divides both CAC and gross profit per customer.
  const months = spend.isZero()
    ? format(spend, false)
    : gross.isZero()
      ? null
      : format(spend.div(gross), false)
  return { errors, cac, profit, months }
}
