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

export function displayWeight(input: typeof example, unit: Unit, lang: string) {
  const value = read(input.weight, lang)
  if (!value || unit === input.unit) return input.weight
  const converted = unit === "kg" ? value.times(kgPerLb) : value.div(kgPerLb)
  return converted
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
  const kg = input.unit === "kg" ? weight : weight?.times(kgPerLb)
  if (input.weight.trim() && (!kg || kg.lt(20) || kg.gt(350)))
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
