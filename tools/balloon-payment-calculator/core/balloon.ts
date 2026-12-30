import { fixed, moneyFormatter } from "@workspace/cash-flows"
import { amortizeLoan } from "@workspace/loan-amortization"

export const blank = { amount: "", rate: "", months: "", due: "" }
export const example = { amount: "100000", rate: "6", months: "360", due: "60" }
type Inputs = typeof blank

export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<keyof Inputs, true>> = {}
  const amount = fixed(input.amount, lang, 2)
  const rate = fixed(input.rate, lang, 4)
  const months = fixed(input.months, lang, 0)
  const due = fixed(input.due, lang, 0)
  if (input.amount.trim() && (amount === null || amount <= 0n))
    errors.amount = true
  if (input.rate.trim() && (rate === null || rate < 0n || rate > 1000000n))
    errors.rate = true
  if (input.months.trim() && (months === null || months < 3n || months > 600n))
    errors.months = true
  if (
    input.due.trim() &&
    (due === null ||
      due < 2n ||
      due >= 600n ||
      (months !== null && !errors.months && due >= months))
  )
    errors.due = true
  if (
    amount === null ||
    rate === null ||
    months === null ||
    due === null ||
    Object.keys(errors).length
  )
    return { errors, result: null }
  const { payments, borrowed } = amortizeLoan({
    amount: Number(amount) / 100,
    annualRate: Number(rate) / 10000,
    months: Number(months),
    method: "fixedPayment",
  })
  const priorPayments = Number(due) - 1
  const last = payments[priorPayments]
  if (!last || last.balance.isZero())
    return { errors, result: null, rounding: true }
  const monthly = payments[0]!.payment
  // The balance is measured immediately after the maturity month's installment.
  const final = last.payment.plus(last.balance)
  const total = monthly.times(priorPayments).plus(final)
  const money = moneyFormatter(lang)
  const format = (n: typeof monthly) => money(BigInt(n.times(100).toFixed(0)))
  return {
    errors,
    result: {
      monthly: format(monthly),
      extra: format(last.balance),
      final: format(final),
      interest: format(total.minus(borrowed)),
      total: format(total),
    },
  }
}
