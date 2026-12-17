/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { amortizeLoan } from "@workspace/loan-amortization"
import { Decimal } from "decimal.js"

export const purchase = ["price", "down", "rate", "months"] as const
export const extras = ["fees", "trade", "payoff"] as const
export type Field = (typeof purchase)[number] | (typeof extras)[number]
type Issue = "invalid" | "amountError" | "positive" | "rateError" | "termError"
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
    if (key === "months") {
      if (!n.isInteger() || n.lt(1) || n.gt(240)) errors[key] = "termError"
    } else if (key === "rate") {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (n.lt(0) || n.gt(1e12) || n.dp() > 2) errors[key] = "amountError"
    else if (key === "price" && n.isZero()) errors.price = "positive"
    if (errors[key]) return
    return n.isZero() ? zero : n
  }
  const price = read("price")
  const down = read("down") ?? zero
  const rate = read("rate")
  const months = read("months")
  const fees = read("fees") ?? zero
  const trade = read("trade") ?? zero
  const payoff = read("payoff") ?? zero
  if (!price || Object.keys(errors).length) return { errors, result: null }
  const equity = trade.minus(payoff)
  const loan = price.plus(fees).minus(down).minus(equity)
  let schedule
  if (loan.gt(0)) {
    if (!rate || !months) return { errors, result: null }
    schedule = amortizeLoan({
      amount: loan.toNumber(),
      annualRate: rate.toNumber(),
      months: months.toNumber(),
      method: "fixedPayment",
    })
  }
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => currency.format(n.toFixed(2) as `${number}`)
  return {
    errors,
    rollover: equity.lt(0),
    cash: !schedule,
    result: {
      monthly: money(schedule?.payments[0]?.payment ?? zero),
      equity: money(equity),
      loan: money(schedule?.borrowed ?? zero),
      payments: (schedule?.payments.length ?? 0).toLocaleString(lang),
      last: money(schedule?.payments.at(-1)?.payment ?? zero),
      interest: money(schedule?.totalInterest ?? zero),
      total: money(schedule?.totalPaid ?? zero),
    },
  }
}
