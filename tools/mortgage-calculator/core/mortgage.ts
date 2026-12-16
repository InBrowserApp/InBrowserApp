/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const required = ["price", "down", "rate", "years"] as const
export const optional = ["tax", "home", "insurance", "fees"] as const
export type Field = (typeof required)[number] | (typeof optional)[number]
type Issue =
  | "invalid"
  | "amountError"
  | "positive"
  | "downError"
  | "rateError"
  | "termError"
const D = Decimal.clone({ precision: 48 })
const zero = new D(0)

export function calculate(input: Record<Field, string>, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim().replaceAll("−", "-")
    if (!raw) return
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "years") {
      if (!n.isInteger() || n.lt(1) || n.gt(50)) errors[key] = "termError"
    } else if (key === "rate") {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (n.lt(0) || n.gt(1e12) || n.dp() > 2) errors[key] = "amountError"
    else if (key === "price" && n.isZero()) errors.price = "positive"
    if (errors[key]) return
    return n.isZero() ? zero : n
  }
  const price = read("price")
  const down = read("down")
  const rate = read("rate")
  const years = read("years")
  const tax = read("tax") ?? zero
  const home = read("home") ?? zero
  const insurance = read("insurance") ?? zero
  const fees = read("fees") ?? zero
  if (price && down?.gte(price)) errors.down = "downError"
  if (!price || !down || !years || !rate || Object.keys(errors).length)
    return { errors, result: null }

  const loan = price.minus(down)
  const months = years.toNumber() * 12
  const r = rate.div(1200)
  const payment = r.isZero()
    ? loan.div(months)
    : loan.times(r).div(new D(1).minus(r.plus(1).pow(-months)))
  // Add the amounts a buyer sees in the budget. Keep the unrounded annuity for lifetime interest.
  const monthlyTax = tax.div(12).toDP(2)
  const monthlyHome = home.div(12).toDP(2)
  const monthly = payment
    .toDP(2)
    .plus(monthlyTax)
    .plus(monthlyHome)
    .plus(insurance)
    .plus(fees)
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => currency.format(n.toFixed(2) as `${number}`)
  const share = down.times(100).div(price)
  return {
    errors,
    result: {
      monthly: money(monthly),
      payment: money(payment),
      monthlyTax: money(monthlyTax),
      monthlyHome: money(monthlyHome),
      monthlyInsurance: money(insurance),
      monthlyFees: money(fees),
      loan: money(loan),
      share: share.toNumber().toLocaleString(lang, {
        maximumFractionDigits: share.gt(99.99) || share.lt(0.01) ? 14 : 2,
      }),
      interest: money(r.isZero() ? zero : payment.times(months).minus(loan)),
    },
  }
}
