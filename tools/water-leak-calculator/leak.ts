/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 96 })
const gallon = new D("3.785411784")
export const units = {
  "m³": new D(1000),
  "1000 US gal": gallon.times(1000),
  "100 ft³": new D("0.3048").pow(3).times(100000),
}
export type Unit = keyof typeof units
export type Mode = keyof typeof examples
export const examples = {
  drips: { quantity: "60", seconds: "60" },
  volume: { quantity: "100", seconds: "300" },
}
type Sample = typeof examples.drips
type ErrorKey = "tooLong" | "number" | "whole" | "positive" | "nonnegative"
const periods = [
  ["day", 1],
  ["month", 30],
  ["year", 365],
] as const

export function calculate(
  mode: Mode,
  sample: Sample,
  price: string,
  unit: Unit,
  lang: string
) {
  const errors: Partial<Record<keyof Sample | "price", ErrorKey>> = {}
  function read(key: keyof typeof errors, raw: string) {
    const text = raw.trim()
    if (!text) return
    if (text.length > 24) {
      errors[key] = "tooLong"
      return
    }
    const isCount = key === "quantity" && mode === "drips"
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = isCount ? "whole" : "number"
      return
    }
    const value = new D(parsed.value)
    if (isCount && (value.lt(0) || !value.isInteger())) errors[key] = "whole"
    else if (key === "seconds" && value.lte(0)) errors[key] = "positive"
    else if (value.lt(0)) errors[key] = "nonnegative"
    else return value.abs()
    return undefined
  }
  const quantity = read("quantity", sample.quantity)
  const seconds = read("seconds", sample.seconds)
  const rate = read("price", price)
  if (!quantity || !seconds) return { errors }
  // Scale the sample before division so rounding never feeds into a later period.
  const ml = mode === "drips" ? quantity.times("0.25") : quantity
  const perDay = ml.times(86400).div(1000)
  function format(n: Decimal, money = false) {
    if (n.e > 15 || n.e < -6) return n.toExponential(4)
    const digits = n.isZero() ? 2 : Math.max(2, 1 - n.e)
    return new Intl.NumberFormat(lang, {
      minimumFractionDigits: money ? 2 : 0,
      maximumFractionDigits: digits,
    }).format(n.toString() as `${number}`)
  }
  const result = periods.map(([period, days]) => {
    const numerator = perDay.times(days)
    return {
      period,
      liters: format(numerator.div(seconds)) + " L",
      gallons: format(numerator.div(seconds.times(gallon))) + " US gal",
      cost: rate
        ? format(numerator.times(rate).div(seconds.times(units[unit])), true)
        : undefined,
    }
  })
  return { errors, result }
}
