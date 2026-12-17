import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 64 })
export type HeightUnit = "cm" | "m" | "ft"
export type WeightUnit = "kg" | "lb"
type Measurements = {
  height: string
  inches: string
  weight: string
  heightUnit: HeightUnit
  weightUnit: WeightUnit
}
export const blank: Measurements = {
  height: "",
  inches: "",
  weight: "",
  heightUnit: "cm",
  weightUnit: "kg",
}
export const example: Measurements = { ...blank, height: "170", weight: "65" }
export const categories = ["under", "healthy", "over", "obesity"] as const

function read(value: string, lang: string) {
  const text = value.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return null
  if (text.length > 24 || /e/i.test(text)) return new D(NaN)
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind === "valid") return new D(parsed.value)
  if (/^\d*\.\d+$/.test(text) && parseDecimalText(text, lang).kind !== "valid")
    return new D(text)
  return new D(NaN)
}
export function calculate(input: Measurements, lang: string) {
  const h = read(input.height, lang)
  const w = read(input.weight, lang)
  const ft = input.heightUnit === "ft"
  const inches = ft ? read(input.inches, lang) : null
  const cm = ft
    ? h
        ?.times(12)
        .plus(inches ?? 0)
        .times("2.54")
    : h?.times(input.heightUnit === "m" ? 100 : 1)
  const kg = w?.times(input.weightUnit === "lb" ? "0.45359237" : 1)
  const errors: Partial<
    Record<
      "height" | "weight" | "inches",
      "heightError" | "weightError" | "feetError" | "inchesError"
    >
  > = {}
  if (inches && !(inches.gte(0) && inches.lt(12))) errors.inches = "inchesError"
  if (ft && h && !h.isInteger()) errors.height = "feetError"
  else if (cm && !errors.inches && !(cm.gte(50) && cm.lte(300)))
    errors.height = ft ? "feetError" : "heightError"
  if (kg && !(kg.gte(10) && kg.lte(700))) errors.weight = "weightError"

  function format(n: Decimal) {
    return n
      .toNumber()
      .toLocaleString(lang, { maximumFractionDigits: 6, useGrouping: false })
  }
  function showHeight(unit: HeightUnit) {
    if (!cm || errors.height || errors.inches || unit === input.heightUnit)
      return { height: input.height, inches: input.inches }
    if (unit !== "ft")
      return { height: format(unit === "m" ? cm.div(100) : cm), inches: "" }
    const total = cm.div("2.54").toDecimalPlaces(6)
    return {
      height: format(total.div(12).floor()),
      inches: format(total.mod(12)),
    }
  }
  function showWeight(unit: WeightUnit) {
    if (!kg || errors.weight || unit === input.weightUnit) return input.weight
    return format(unit === "kg" ? kg : kg.div("0.45359237"))
  }
  function result():
    | { category: (typeof categories)[number]; value: string }
    | undefined {
    if (!cm || !kg || Object.keys(errors).length) return
    const bmi = kg.times(10000).div(cm.times(cm))
    const category = bmi.lt("18.5")
      ? "under"
      : bmi.lt(25)
        ? "healthy"
        : bmi.lt(30)
          ? "over"
          : "obesity"
    const rounded = bmi.toDecimalPlaces(2)
    // Never show the next category's lower bound as an exact result.
    const below = rounded.gt(bmi) && [18.5, 25, 30].includes(rounded.toNumber())
    return { category, value: (below ? "< " : "") + format(rounded) }
  }
  return { errors, showHeight, showWeight, result: result() } as const
}
