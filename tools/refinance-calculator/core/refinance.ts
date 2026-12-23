/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { amortizeLoan, MAX_AMOUNT } from "@workspace/loan-amortization"
import { parseDecimalText } from "@workspace/localized-number"

export const loans = ["current", "new"] as const
export const rows = ["payment", "interest", "balance"] as const
export type Field =
  | "amount"
  | "current_rate"
  | "new_rate"
  | "remaining"
  | "term"
  | "fee"
  | "horizon"
export type InputValues = Record<Field, string>
type Issue = "invalid" | "rateError" | "amountError" | "feeError" | "termError"

export function calculate(input: InputValues, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim().replaceAll("−", "-")
    if (!raw) return key === "fee" ? 0 : undefined
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new Decimal(parsed.value)
    if (key === "remaining" || key === "term" || key === "horizon") {
      if (!n.isInteger() || n.lt(1) || n.gt(600)) errors[key] = "termError"
    } else if (key.endsWith("rate")) {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (
      n.lt(0) ||
      n.gt(MAX_AMOUNT) ||
      n.dp() > 2 ||
      (key === "amount" && n.isZero())
    ) {
      errors[key] = key === "amount" ? "amountError" : "feeError"
    }
    if (errors[key]) return
    return n.toNumber() || 0
  }
  const amount = read("amount")
  const currentRate = read("current_rate"),
    newRate = read("new_rate")
  const remaining = read("remaining"),
    term = read("term"),
    fee = read("fee"),
    horizon = read("horizon")
  if (
    !amount ||
    currentRate === undefined ||
    newRate === undefined ||
    !remaining ||
    !term ||
    fee === undefined ||
    !horizon
  )
    return { errors, result: null }
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (value: Decimal) =>
    format.format(value.toFixed(2) as `${number}`)
  const current = amortizeLoan({
    amount,
    annualRate: currentRate,
    months: remaining,
    method: "fixedPayment",
  })
  const replacement = amortizeLoan({
    amount,
    annualRate: newRate,
    months: term,
    method: "fixedPayment",
  })
  // At payoff both options have repaid the same principal. Compare only interest and cash fees.
  let breakEven: number | null = fee === 0 ? 0 : null
  let savings = new Decimal(-fee)
  for (let i = 0; breakEven === null && i < current.payments.length; i++) {
    savings = savings
      .plus(current.payments[i]!.interest)
      .minus(replacement.payments[i]?.interest ?? 0)
    if (savings.gte(0)) breakEven = i + 1
  }
  const through = (loan: typeof current) => {
    const interest =
      horizon >= loan.payments.length
        ? loan.totalInterest
        : loan.payments
            .slice(0, horizon)
            .reduce((total, p) => total.plus(p.interest), new Decimal(0))
    const balance = loan.payments[horizon - 1]?.balance ?? new Decimal(0)
    return {
      interest,
      values: {
        payment: money(loan.payments[0]!.payment),
        interest: money(interest),
        balance: money(balance),
      },
    }
  }
  const keep = through(current),
    refi = through(replacement)
  return {
    errors,
    result: {
      current: keep.values,
      new: refi.values,
      at: money(keep.interest.minus(refi.interest).minus(fee)),
      lifetime: money(
        current.totalInterest.minus(replacement.totalInterest).minus(fee)
      ),
      breakEven,
      months: horizon.toLocaleString(lang),
      fee: money(new Decimal(fee)),
    },
  }
}
