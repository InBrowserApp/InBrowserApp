/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const periods = { monthly: 12, yearly: 1, weekly: 52, biweekly: 26 }
export type Period = keyof typeof periods
export const payments = [
  "housing",
  "auto",
  "cards",
  "student",
  "other",
] as const
export type Field = "income" | (typeof payments)[number] | "target"
export type Values = Record<Field, string>
export const blank: Values = {
  income: "",
  housing: "",
  auto: "",
  cards: "",
  student: "",
  other: "",
  target: "",
}
export const example = {
  ...blank,
  income: "6000",
  housing: "1500",
  auto: "100",
  other: "400",
  target: "35",
}

const D = Decimal.clone({ precision: 44 })
export function calculate(input: Values, period: Period, lang: string) {
  const errors = new Set<Field>()
  function read(key: Field) {
    const text = input[key].trim()
    if (!text) return null
    const parsed =
      text.length > 32 || /e/i.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed?.kind === "valid" && !/\.\d{3}/.test(parsed.value)) {
      const value = new D(parsed.value)
      if (
        value.gte(key === "income" ? 1 : 0) &&
        value.lt(1e12) &&
        (key !== "target" || value.lte(100))
      )
        return value.abs()
    }
    errors.add(key)
    return null
  }
  const income = read("income")
  const housing = read("housing") ?? new D(0)
  const other = D.sum(...payments.slice(1).map((k) => read(k) ?? 0))
  const rate = read("target")
  if (!income || payments.some((k) => errors.has(k)))
    return { errors, result: null }
  const annual = income.mul(periods[period])
  const total = other.plus(housing)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const amount = (x: Decimal) => money.format(x.toFixed(2) as `${number}`)
  const ratio = (x: Decimal) =>
    percent.format(x.mul(12).div(annual).toFixed(4) as `${number}`)
  // Apply the target before dividing by 12. Never round a housing ceiling upward.
  let target = null
  if (rate) {
    const ceiling = annual.mul(rate).div(1200).minus(other)
    target = {
      rate: percent.format(rate.div(100).toNumber()),
      limit: ceiling.lt(0)
        ? null
        : amount(ceiling.toDecimalPlaces(2, Decimal.ROUND_FLOOR)),
    }
  }
  return {
    errors,
    result: {
      gross: amount(annual.div(12)),
      total: amount(total),
      share: ratio(housing),
      ratio: ratio(total),
      target,
    },
  }
}
