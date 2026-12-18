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
const keys = ["income", ...payments, "target"] as const
export type Field = (typeof keys)[number]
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
  const values = {} as Record<Field, Decimal>
  for (const key of keys) {
    const text = input[key].trim()
    if (!text) {
      values[key] = new D(0)
      continue
    }
    const parsed =
      text.length > 32 || /e/i.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors.add(key)
      continue
    }
    const n = new D(parsed.value)
    if (
      n.lt(key === "income" ? 1 : 0) ||
      n.gte(1e12) ||
      /\.\d{3}/.test(parsed.value) ||
      (key === "target" && n.gt(100))
    )
      errors.add(key)
    values[key] = n
  }
  if (errors.size || values.income.isZero()) return { errors, result: null }
  const annual = values.income.mul(periods[period])
  const total = D.sum(...payments.map((k) => values[k]))
  const other = total.minus(values.housing)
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
  const ceiling = annual.mul(values.target).div(1200).minus(other)
  const target = input.target.trim()
    ? {
        rate: percent.format(values.target.div(100).toNumber()),
        limit: ceiling.lt(0)
          ? null
          : amount(ceiling.toDecimalPlaces(2, Decimal.ROUND_FLOOR)),
      }
    : null
  return {
    errors,
    result: {
      gross: amount(annual.div(12)),
      total: amount(total),
      share: ratio(values.housing),
      ratio: ratio(total),
      target,
    },
  }
}
