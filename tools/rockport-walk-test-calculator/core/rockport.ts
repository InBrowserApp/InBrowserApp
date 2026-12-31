import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"

export type Unit = "kg" | "lb"
export const example = {
  sex: "male",
  age: "45",
  weight: "70",
  unit: "kg" as Unit,
  minutes: "15",
  seconds: "30",
  pulse: "130",
}
const limits = {
  age: [30, 69],
  minutes: [5, 59],
  seconds: [0, 59],
  pulse: [30, 250],
} as const
export type Field = keyof typeof limits | "weight"
const kgPerLb = 0.45359237

function read(text: string, lang: string) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  return parsed.kind === "valid" && !/[eE]/.test(parsed.value)
    ? new Decimal(parsed.value)
    : null
}

function weightRange(value: Decimal, unit: Unit) {
  const kg = unit === "kg" ? value : value.times(kgPerLb)
  return kg.lt(20) ? -1 : kg.gt(350) ? 1 : 0
}

export function displayWeight(input: typeof example, unit: Unit, lang: string) {
  if (unit === input.unit) return input.weight
  const value = read(input.weight, lang)
  if (!value) return input.weight
  const converted = unit === "kg" ? value.times(kgPerLb) : value.div(kgPerLb)
  // Round toward the original side of a limit so retyping stays valid or invalid.
  let rounded = converted.toDecimalPlaces(3)
  if (weightRange(rounded, unit) !== weightRange(value, input.unit)) {
    rounded = converted.toDecimalPlaces(
      3,
      converted.lt(rounded) ? Decimal.ROUND_FLOOR : Decimal.ROUND_CEIL
    )
  }
  return rounded
    .toNumber()
    .toLocaleString(lang, { useGrouping: false, maximumFractionDigits: 3 })
}

function clock(seconds: number) {
  return Math.floor(seconds / 60) + ":" + String(seconds % 60).padStart(2, "0")
}

export function calculate(input: typeof example, lang: string) {
  const errors: Partial<Record<Field, boolean>> = {}
  function integer(key: keyof typeof limits) {
    const value = read(input[key], lang)
    const [min, max] = limits[key]
    if (!value?.isInteger() || value.lt(min) || value.gt(max)) {
      if (input[key].trim()) errors[key] = true
      return null
    }
    return value.toNumber()
  }
  const age = integer("age")
  const pulse = integer("pulse")
  const minutes = integer("minutes")
  const seconds = integer("seconds")
  const weight = read(input.weight, lang)
  if (input.weight.trim() && (!weight || weightRange(weight, input.unit) !== 0))
    errors.weight = true
  if (
    !weight ||
    errors.weight ||
    age === null ||
    minutes === null ||
    seconds === null ||
    pulse === null
  )
    return { errors }
  const pounds = input.unit === "lb" ? weight : weight.div(kgPerLb)
  const duration = minutes * 60 + seconds
  // Rockport relative VO₂ max. Apply the minutes coefficient to total seconds.
  const vo2 = new Decimal(132.853)
    .minus(pounds.times(0.0769))
    .minus(new Decimal(age).times(0.3877))
    .plus(input.sex === "male" ? 6.315 : 0)
    .minus(new Decimal(duration).times(3.2649).div(60))
    .minus(new Decimal(pulse).times(0.1565))
  if (vo2.lte(0)) return { errors, invalid: true }
  const rounded = vo2.toDecimalPlaces(1)
  const estimate = rounded.isZero()
    ? "< " + (0.1).toLocaleString(lang)
    : rounded.toNumber().toLocaleString(lang, { minimumFractionDigits: 1 })
  return {
    errors,
    result: {
      estimate: estimate + " mL/kg/min",
      time: clock(duration),
      pace: clock(Math.round(duration / 1.609344)),
    },
  }
}
