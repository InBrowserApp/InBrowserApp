import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 60 })
const kilogramsPerPound = "0.45359237"
export type Unit = "kg" | "lb"
export type Inputs = {
  weight: string
  unit: Unit
  power: string
  target: string
}

function read(raw: string, lang: string, zero = false) {
  const text = raw.trim()
  if (text.length > 64 || /e/i.test(text)) return
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return
  const value = new D(parsed.value)
  if (value.precision(true) > 16 || value.decimalPlaces() > 16) return
  return value.gt(0) || (zero && value.isZero()) ? value.abs() : undefined
}

export function format(n: Decimal, lang: string) {
  const rounded = n.toDecimalPlaces(2).toSignificantDigits(15)
  const value =
    !n.isZero() && rounded.isZero() ? n.toSignificantDigits(3) : rounded
  const text = value
    .toNumber()
    .toLocaleString(lang, { useGrouping: false, maximumSignificantDigits: 15 })
  return value.eq(n) ? text : "≈ " + text
}

export function calculate(input: Inputs, unit: Unit, lang: string) {
  const weight = read(input.weight, lang)
  const power = read(input.power, lang, true)
  const target = read(input.target, lang)
  const kg = input.unit === "kg" ? weight : weight?.times(kilogramsPerPound)
  // Keep calculations tied to the last typed weight across unit switches.
  const displayWeight =
    kg && unit !== input.unit
      ? (unit === "kg" ? kg : kg.div(kilogramsPerPound))
          .toNumber()
          .toLocaleString(lang, {
            useGrouping: false,
            maximumSignificantDigits: 8,
          })
      : input.weight
  const errors = {
    weight: !!input.weight.trim() && !weight,
    power: !!input.power.trim() && !power,
    target: !!input.target.trim() && !target,
  }
  const ratio = kg && power?.div(kg)
  const required = kg && target?.times(kg)
  const gap = required && power && required.minus(power)
  return { displayWeight, errors, ratio, required, gap }
}
