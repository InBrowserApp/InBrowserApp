/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const fields = ["amount", "payment", "months"] as const
type Field = (typeof fields)[number]
export type Quote = Record<Field, string>
const D = Decimal.clone({ precision: 44 })

// The first month's interest cannot exceed total interest. Present value
// decreases with the rate, so the nonnegative root is unique.
function solve(
  amount: Decimal,
  payment: Decimal,
  months: number,
  interest: Decimal
) {
  let lo = new D(0)
  let hi = interest.div(amount)
  if (months === 1 || interest.isZero()) return hi
  for (let i = 0; i < 64; i++) {
    const r = lo.plus(hi).div(2)
    const discount = r.plus(1).pow(-months)
    const present = payment.times(new D(1).minus(discount)).div(r)
    if (present.gt(amount)) lo = r
    else hi = r
  }
  return lo.plus(hi).div(2)
}

export function calculate(input: Quote, lang: string) {
  const errors: Partial<Record<Field, "moneyError" | "termError">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 32 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    // Check written digits before Decimal drops zeros from ambiguous inputs like 8.000.
    const text = parsed?.kind === "valid" ? parsed.value : ""
    const value = text ? new D(text) : null
    if (key === "months") {
      if (!value || text.includes(".") || value.lt(1) || value.gt(600))
        errors[key] = "termError"
    } else if (!value || value.lte(0) || value.gt(1e12) || /\.\d{3}/.test(text))
      errors[key] = "moneyError"
    return errors[key] ? undefined : value
  }
  const amount = read("amount"),
    payment = read("payment"),
    months = read("months")
  if (!amount || !payment || !months) return { errors, result: null }
  const total = payment.times(months)
  const interest = total.minus(amount)
  if (interest.lt(0)) return { errors, result: null, shortfall: true }
  const monthly = solve(amount, payment, months.toNumber(), interest)
  return {
    errors,
    result: {
      nominal: monthly.times(12),
      effective: monthly.plus(1).pow(12).minus(1),
      monthly,
      interest,
      total,
    },
  }
}

export function formatResults(
  result: NonNullable<ReturnType<typeof calculate>["result"]>,
  lang: string
) {
  const currency = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => currency.format(n.toFixed(2) as `${number}`)
  const percent = (n: Decimal) =>
    new Intl.NumberFormat(lang, {
      style: "percent",
      ...(n.gte(1e5)
        ? { notation: "scientific", maximumSignificantDigits: 6 }
        : n.gt(0) && n.lt("0.000001")
          ? { maximumSignificantDigits: 4 }
          : { maximumFractionDigits: 4 }),
    }).format(n.toNumber())
  return {
    nominal: percent(result.nominal),
    effective: percent(result.effective),
    monthly: percent(result.monthly),
    interest: money(result.interest),
    total: money(result.total),
  }
}
