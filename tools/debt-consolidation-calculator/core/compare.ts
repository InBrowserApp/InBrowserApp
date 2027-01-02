import { amortizeLoan } from "@workspace/loan-amortization"
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["balance", "rate", "payment"] as const
export const terms = ["rate", "term", "fee"] as const
type Key = (typeof fields)[number] | (typeof terms)[number]
export type Debt = Record<(typeof fields)[number], string>
export type Offer = Record<(typeof terms)[number], string>
export const example = {
  debts: [
    { balance: "3000", rate: "18", payment: "150" },
    { balance: "2000", rate: "12", payment: "100" },
  ],
  offer: { rate: "10", term: "36", fee: "150" },
}

type Problem =
  | "amountError"
  | "rateError"
  | "termError"
  | "feeError"
  | "tooLow"
  | "tooLong"
type Errors = Partial<Record<Key, Problem>>

// Money in cents, annual percentages in ten-thousandths.
function read(text: string, key: Key, errors: Errors, lang: string) {
  const raw = text.trim()
  if (!raw) return key === "fee" ? 0n : undefined
  const parsed =
    raw.length <= 32
      ? parseDecimalText(raw, lang, { allowGrouping: false })
      : null
  const places = key === "rate" ? 4 : key === "term" ? 0 : 2
  if (parsed?.kind === "valid" && /^\+?\d+(\.\d*)?$/.test(parsed.value)) {
    const [whole, fraction = ""] = parsed.value.split(".")
    const max =
      key === "rate" ? 1000000n : key === "term" ? 600n : 100000000000n
    if (fraction.length <= places) {
      const value = BigInt(whole! + fraction.padEnd(places, "0"))
      if (value <= max && (value > 0n || key === "rate" || key === "fee"))
        return value
    }
  }
  errors[key] =
    key === "fee"
      ? "feeError"
      : key === "term"
        ? "termError"
        : key === "rate"
          ? "rateError"
          : "amountError"
  return undefined
}
function payoff(row: Debt, lang: string) {
  const errors: Errors = {}
  const balance = read(row.balance, "balance", errors, lang)
  const rate = read(row.rate, "rate", errors, lang)
  const payment = read(row.payment, "payment", errors, lang)
  if (!balance || rate === undefined || !payment) return { errors }
  let left = balance
  let interest = 0n
  for (let months = 1; months <= 600; months++) {
    const charge = (left * rate + 6000000n) / 12000000n
    if (payment <= charge) {
      errors.payment = "tooLow"
      return { errors }
    }
    interest += charge
    left += charge
    if (left <= payment)
      return {
        errors,
        plan: {
          balance,
          interest,
          months,
          first: months === 1 ? left : payment,
          last: left,
        },
      }
    left -= payment
  }
  errors.payment = "tooLong"
  return { errors }
}

export function compare(debts: Debt[], offer: Offer, lang: string) {
  const accounts = debts.map((d) => payoff(d, lang))
  const errors: Errors = {}
  const annualRate = read(offer.rate, "rate", errors, lang)
  const term = read(offer.term, "term", errors, lang)
  const fee = read(offer.fee, "fee", errors, lang)
  const plans = accounts.flatMap((a) => (a.plan ? [a.plan] : []))
  if (
    plans.length !== debts.length ||
    annualRate === undefined ||
    !term ||
    fee === undefined
  )
    return { accounts, errors }
  const principal = plans.reduce((s, p) => s + p.balance, 0n)
  const months = Math.max(...plans.map((p) => p.months))
  const interest = plans.reduce((s, p) => s + p.interest, 0n)
  const first = plans.reduce((s, p) => s + p.first, 0n)
  const last = plans.reduce(
    (s, p) => s + (p.months === months ? p.last : 0n),
    0n
  )
  const loan = amortizeLoan({
    amount: Number(principal) / 100,
    annualRate: Number(annualRate) / 10000,
    months: Number(term),
    method: "fixedPayment",
  })
  const newInterest = BigInt(loan.totalInterest.times(100).toFixed(0))
  const savings = interest - newInterest - fee
  const status: "extra" | "saved" | "same" =
    savings < 0n ? "extra" : savings > 0n ? "saved" : "same"
  const payments = loan.payments
  const newFirst = BigInt(payments[0]!.payment.times(100).toFixed(0))
  return {
    accounts,
    errors,
    result: {
      principal,
      status,
      difference: savings < 0n ? -savings : savings,
      warning: savings < 0n && newFirst < first,
      current: {
        first,
        months,
        last,
        interest,
        fee: 0n,
        total: principal + interest,
      },
      newLoan: {
        first: newFirst,
        months: payments.length,
        last: BigInt(payments.at(-1)!.payment.times(100).toFixed(0)),
        interest: newInterest,
        fee,
        total: principal + newInterest + fee,
      },
    },
  }
}
