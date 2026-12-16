/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const units = ["years", "months", "days"] as const
const fields = ["principal", "rate", "term"] as const
export type Field = (typeof fields)[number]
export type Input = Record<Field, string> & {
  unit: (typeof units)[number]
  basis: 365 | 360
}
type ErrorKey =
  | "invalid"
  | "principalError"
  | "rateError"
  | "termError"
  | "daysError"

// Three 18-character inputs can contribute up to 54 significant digits.
const D = Decimal.clone({ precision: 64 })

export function calculate(input: Input, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(field: Field) {
    const raw = input[field].trim().replaceAll("−", "-")
    if (!raw) return
    const parsed =
      raw.length > 18 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[field] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (field === "principal" && (value.lte(0) || value.dp() > 2))
      errors[field] = "principalError"
    if (field === "rate" && value.lt(0)) errors[field] = "rateError"
    if (field === "term") {
      if (input.unit === "days") {
        if (value.lte(0) || !value.isInteger()) errors[field] = "daysError"
      } else if (value.lte(0)) errors[field] = "termError"
    }
    return value
  }
  const principal = read("principal")
  const rate = read("rate")
  const term = read("term")
  if (!principal || !rate || !term || Object.keys(errors).length)
    return { errors, result: null }
  const divisor = { years: 1, months: 12, days: input.basis }[input.unit]
  const interest = principal
    .times(rate)
    .times(term)
    .div(100 * divisor)
    .toDecimalPlaces(2)
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 18 })
  const format = (value: Decimal) =>
    number.format(value.toFixed() as `${number}`)
  const time =
    divisor === 1
      ? format(term)
      : `(${format(term)} / ${number.format(divisor)})`
  return {
    errors,
    result: {
      interest: money.format(interest.toFixed() as `${number}`),
      total: money.format(principal.plus(interest).toFixed() as `${number}`),
      formula: `${format(principal)} × (${format(rate)} / ${number.format(100)}) × ${time}`,
    },
  }
}
