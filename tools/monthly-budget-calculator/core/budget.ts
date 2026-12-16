/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const income = ["pay", "extra"] as const
export const expenses = [
  "housing",
  "utilities",
  "food",
  "transport",
  "insurance",
  "debt",
  "other",
] as const
export const fields = [...income, ...expenses, "savings"] as const
export type Field = (typeof fields)[number]
const periods = { weekly: 52, fortnightly: 26, monthly: 12, yearly: 1 }
export type Period = keyof typeof periods
export const frequencies = Object.keys(periods) as Period[]
export type Entry = { amount: string; period: Period }
export type Budget = Record<Field, Entry>

export function blank(): Budget {
  return Object.fromEntries(
    fields.map((key) => [key, { amount: "", period: "monthly" }])
  ) as Budget
}

export const example: Budget = {
  ...blank(),
  pay: { amount: "1500", period: "fortnightly" },
  housing: { amount: "1200", period: "monthly" },
  food: { amount: "120", period: "weekly" },
  insurance: { amount: "600", period: "yearly" },
  savings: { amount: "300", period: "monthly" },
}

export function calculate(input: Budget, lang: string) {
  const errors = new Set<Field>()
  const monthly = {} as Record<Field, Decimal>
  for (const key of fields) {
    const { amount, period } = input[key]
    const raw = amount.trim()
    if (!raw) {
      monthly[key] = new Decimal(0)
      continue
    }
    const parsed =
      raw.length > 32 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors.add(key)
      continue
    }
    const n = new Decimal(parsed.value)
    if (n.isNegative() || n.gt(1e12) || /\.\d{3}/.test(parsed.value))
      errors.add(key)
    monthly[key] = n.times(periods[period]).div(12).toDP(2)
  }
  if (errors.size || !input.pay.amount.trim()) return { errors, result: null }

  const sum = (keys: readonly Field[]) =>
    Decimal.sum(...keys.map((key) => monthly[key]))
  const earned = sum(income),
    spent = sum(expenses)
  const balance = earned.minus(spent).minus(monthly.savings)
  const status = balance.isZero()
    ? "balanced"
    : balance.lt(0)
      ? "shortfall"
      : "remaining"
  const formatter = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (value: Decimal) =>
    formatter.format(value.toFixed(2) as `${number}`)
  const items = [...income, ...expenses]
    .filter((key) => input[key].amount.trim())
    .map((key) => ({ key, value: money(monthly[key]) }))
  return {
    errors,
    result: {
      status,
      balance: money(balance.abs()),
      income: money(earned),
      expenses: money(spent),
      savings: money(monthly.savings),
      items,
    } as const,
  }
}
