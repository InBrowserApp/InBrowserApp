/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 64 })
export const fields = [
  "years",
  "saved",
  "deposit",
  "before",
  "retired",
  "after",
  "spending",
  "income",
] as const
export type Field = (typeof fields)[number]
export type Inputs = Record<Field, string>
type ErrorKey = "yearsError" | "retiredError" | "amountError" | "rateError"
export function kind(key: Field) {
  if (key === "years" || key === "retired") return "years"
  if (key === "before" || key === "after") return "rate"
  return "amount"
}

function read(text: string, lang: string) {
  if (!text || text.length > 32 || /[eE]/.test(text)) return null
  const parsed = parseDecimalText(text.replaceAll("−", "-"), lang, {
    allowGrouping: false,
  })
  return parsed.kind === "valid" ? new D(parsed.value) : null
}
function issue(key: Field, value: Decimal | null): ErrorKey | undefined {
  switch (kind(key)) {
    case "years":
      if (
        !value?.isInteger() ||
        value.lt(key === "years" ? 0 : 1) ||
        value.gt(80)
      )
        return key === "years" ? "yearsError" : "retiredError"
      break
    case "rate":
      if (!value || value.lt(-10) || value.gt(20) || value.dp() > 2)
        return "rateError"
      break
    case "amount":
      if (!value || value.lt(0) || value.gte(1e12) || value.dp() > 2)
        return "amountError"
  }
  return undefined
}

// Future value of one unit invested now and of one unit paid at each month end.
function factors(years: Decimal, rate: Decimal) {
  if (rate.isZero()) return { growth: new D(1), payments: years.times(12) }
  const annual = rate.div(100).plus(1)
  const growth = annual.pow(years)
  const monthly = annual.pow(new D(1).div(12)).minus(1)
  return { growth, payments: growth.minus(1).div(monthly) }
}
export function calculate(input: Inputs, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  const values: Partial<Record<Field, Decimal>> = {}
  const duration = read(input.years.trim(), lang)
  const active = duration?.isZero()
    ? fields.filter((key) => key !== "before" && key !== "deposit")
    : fields
  for (const key of active) {
    const text = input[key].trim()
    const value = key === "years" ? duration : read(text, lang)
    const error = issue(key, value)
    if (text && error) errors[key] = error
    if (value && !error) values[key] = value
  }
  if (active.some((key) => !values[key]))
    return { active, errors, result: null }
  const { years, saved, retired, after, income, spending, deposit, before } =
    values as Record<Field, Decimal>
  const draw = factors(retired, after)
  const withdrawal = D.max(0, spending.minus(income))
  const target = withdrawal.times(draw.payments).div(draw.growth)
  let balance = saved
  let required: Decimal | null = null
  if (!years.isZero()) {
    const save = factors(years, before)
    const initial = saved.times(save.growth)
    balance = initial.plus(deposit.times(save.payments))
    // Remove residual digits from the monthly roots before rounding up to cents.
    required = D.max(0, target.minus(initial).div(save.payments))
      .toDecimalPlaces(30)
      .toDecimalPlaces(2, D.ROUND_CEIL)
  }
  const supported = income.plus(balance.times(draw.growth).div(draw.payments))
  const difference = balance.toDecimalPlaces(2).minus(target.toDecimalPlaces(2))
  const format = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const money = (n: Decimal) => format.format(n.toFixed(2) as `${number}`)
  return {
    active,
    errors,
    result: {
      balance: money(balance),
      target: money(target),
      status: difference.isZero()
        ? "matched"
        : difference.gt(0)
          ? "surplus"
          : "gap",
      difference: money(difference.abs()),
      required: required && money(required),
      withdrawal: money(withdrawal),
      supported: money(supported),
    } as const,
  }
}
