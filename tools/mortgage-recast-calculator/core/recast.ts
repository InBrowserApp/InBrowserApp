/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { amortizeLoan, MAX_AMOUNT } from "@workspace/loan-amortization"
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["amount", "rate", "months", "lump", "fee"] as const
type Field = (typeof fields)[number]
export type Values = Record<Field, string>
type Issue =
  | "invalid"
  | "amountError"
  | "feeError"
  | "rateError"
  | "termError"
  | "lumpError"

export function calculate(input: Values, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(key: Field) {
    const raw = input[key].trim().replaceAll("−", "-")
    if (!raw) return key === "fee" ? new Decimal(0) : undefined
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new Decimal(parsed.value)
    if (key === "months") {
      if (!n.isInteger() || n.lt(1) || n.gt(600)) errors[key] = "termError"
    } else if (key === "rate") {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (
      n.lt(0) ||
      n.gt(MAX_AMOUNT) ||
      n.dp() > 2 ||
      (key !== "fee" && n.isZero())
    ) {
      errors[key] = key === "fee" ? "feeError" : "amountError"
    }
    return errors[key] ? undefined : n
  }
  const amount = read("amount"),
    rate = read("rate"),
    term = read("months"),
    lump = read("lump"),
    fee = read("fee")
  if (amount && lump?.gte(amount)) errors.lump = "lumpError"
  if (!amount || !rate || !term || !lump || !fee || errors.lump)
    return { errors, result: null }

  const months = term.toNumber()
  const loan = (balance: Decimal) =>
    amortizeLoan({
      amount: balance.toNumber(),
      annualRate: rate.toNumber(),
      months,
      method: "fixedPayment",
    })
  const current = loan(amount)
  const reduced = loan(amount.minus(lump))
  // A rounded installment must still fit the quoted term without a balloon.
  for (const { payments } of [current, reduced]) {
    if (
      payments.length !== months ||
      payments.at(-1)!.payment.gt(payments[0]!.payment.times(2))
    )
      return { errors, result: null, roundingError: true }
  }
  const payment = current.payments[0]!.payment
  // Keep paying the original installment after prepayment, capped at the amount due.
  let balance = reduced.borrowed
  let interest = new Decimal(0)
  let duration = 0
  while (duration < months && balance.gt(0)) {
    const charge = balance.times(rate).div(1200).toDecimalPlaces(2)
    interest = interest.plus(charge)
    balance = balance.plus(charge).minus(payment)
    duration++
  }
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => format.format(n.toFixed(2) as `${number}`)
  const column = (
    monthly: Decimal,
    length: number,
    cost: Decimal,
    charge: Decimal.Value = 0
  ) => ({
    monthly: money(monthly),
    duration: length.toLocaleString(lang),
    interest: money(cost),
    saved: money(current.totalInterest.minus(cost).minus(charge)),
  })
  const { payment: recastPayment, interest: firstInterest } =
    reduced.payments[0]!
  return {
    errors,
    result: {
      relief: money(payment.minus(recastPayment)),
      balance: money(reduced.borrowed),
      current: column(payment, current.payments.length, current.totalInterest),
      recast: column(
        recastPayment,
        reduced.payments.length,
        reduced.totalInterest,
        fee
      ),
      keep: column(
        Decimal.min(payment, reduced.borrowed.plus(firstInterest)),
        duration,
        interest
      ),
    },
  }
}
