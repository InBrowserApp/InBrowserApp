/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { amortizeLoan, MAX_AMOUNT } from "@workspace/loan-amortization"
import { parseDecimalText } from "@workspace/localized-number"

export const loans = ["a", "b"] as const
export const terms = ["rate", "months", "fee"] as const
type Loan = (typeof loans)[number]
type Term = (typeof terms)[number]
export type Field = "amount" | `${Loan}_${Term}`
export type InputValues = Record<Field, string>
export const rows = [
  "monthly",
  "count",
  "last",
  "interest",
  "fee",
  "cost",
  "total",
] as const
type Issue = "invalid" | "rateError" | "amountError" | "feeError" | "termError"

export function calculate(input: InputValues, lang: string) {
  const errors: Partial<Record<Field, Issue>> = {}
  function read(field: Term | "amount", loan?: Loan) {
    const key = loan ? (`${loan}_${field}` as Field) : "amount"
    const raw = input[key].trim().replaceAll("−", "-")
    if (!raw) return field === "fee" ? 0 : undefined
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new Decimal(parsed.value)
    if (field === "months") {
      if (!n.isInteger() || n.lt(1) || n.gt(600)) errors[key] = "termError"
    } else if (field === "rate") {
      if (n.lt(0) || n.gt(100) || n.dp() > 4) errors[key] = "rateError"
    } else if (
      n.lt(0) ||
      n.gt(MAX_AMOUNT) ||
      n.dp() > 2 ||
      (field === "amount" && n.isZero())
    ) {
      errors[key] = field === "amount" ? "amountError" : "feeError"
    }
    if (errors[key]) return
    return n.toNumber() || 0
  }
  const amount = read("amount")
  const [first, second] = loans.map((id) => {
    const annualRate = read("rate", id),
      months = read("months", id),
      fee = read("fee", id)
    if (!amount || annualRate === undefined || !months || fee === undefined)
      return
    return { amount, annualRate, months, fee, method: "fixedPayment" as const }
  })
  if (!first || !second) return { errors, result: null }
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (value: Decimal) =>
    format.format(value.toFixed(2) as `${number}`)
  function summarize(offer: NonNullable<typeof first>) {
    const { payments, totalPaid, totalInterest } = amortizeLoan(offer)
    const monthly = payments[0]!.payment
    const total = totalPaid.plus(offer.fee)
    return {
      monthly,
      total,
      values: {
        monthly: money(monthly),
        count: payments.length.toLocaleString(lang),
        last: money(payments.at(-1)!.payment),
        interest: money(totalInterest),
        fee: money(new Decimal(offer.fee)),
        cost: money(totalInterest.plus(offer.fee)),
        total: money(total),
      },
    }
  }
  const a = summarize(first),
    b = summarize(second)
  function compare(key: "monthly" | "total") {
    const diff = a[key].minus(b[key])
    return diff.isZero()
      ? null
      : {
          loan: diff.lt(0) ? ("a" as const) : ("b" as const),
          value: money(diff.abs()),
        }
  }
  return {
    errors,
    result: {
      a: a.values,
      b: b.values,
      monthly: compare("monthly"),
      total: compare("total"),
    },
  }
}
