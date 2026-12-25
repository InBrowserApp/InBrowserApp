import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 64 })
const CM_PER_INCH = new D("2.54")
const KG_PER_POUND = new D("0.45359237")
export type HeightUnit = "cm" | "m" | "ft"
export type WeightUnit = "kg" | "lb"
export type Measurements = {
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
export function readMeasurement(value: string, lang: string) {
  const text = value.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
  if (!text) return null
  if (text.length > 24 || /e/i.test(text)) return new D(NaN)
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind === "valid") return new D(parsed.value)
  if (/^\d*\.\d+$/.test(text) && parseDecimalText(text, lang).kind !== "valid")
    return new D(text)
  return new D(NaN)
}
type Limits = { height: [number, number]; weight: [number, number] }

// Round inward at either boundary so displayed measurements remain valid if re-entered.
function imperial(
  value: Decimal,
  factor: Decimal,
  [min, max]: [number, number]
) {
  return value
    .div(factor)
    .toDecimalPlaces(6)
    .clamp(
      new D(min).div(factor).toDecimalPlaces(6, D.ROUND_CEIL),
      new D(max).div(factor).toDecimalPlaces(6, D.ROUND_FLOOR)
    )
}

export function toInches(cm: Decimal, limits: [number, number]) {
  return imperial(cm, CM_PER_INCH, limits)
}

export function measure(input: Measurements, lang: string, limits: Limits) {
  const h = readMeasurement(input.height, lang)
  const w = readMeasurement(input.weight, lang)
  const ft = input.heightUnit === "ft"
  const inches = ft ? readMeasurement(input.inches, lang) : null
  const cm = ft
    ? h
        ?.times(12)
        .plus(inches ?? 0)
        .times(CM_PER_INCH)
    : h?.times(input.heightUnit === "m" ? 100 : 1)
  const kg = w?.times(input.weightUnit === "lb" ? KG_PER_POUND : 1)
  const errors: Partial<
    Record<
      "height" | "weight" | "inches",
      "heightError" | "weightError" | "feetError" | "inchesError"
    >
  > = {}
  if (inches && !(inches.gte(0) && inches.lt(12))) errors.inches = "inchesError"
  if (ft && h && !h.isInteger()) errors.height = "feetError"
  else if (
    cm &&
    !errors.inches &&
    !(cm.gte(limits.height[0]) && cm.lte(limits.height[1]))
  )
    errors.height = ft ? "feetError" : "heightError"
  if (kg && !(kg.gte(limits.weight[0]) && kg.lte(limits.weight[1])))
    errors.weight = "weightError"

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
    const total = toInches(cm, limits.height)
    return {
      height: format(total.div(12).floor()),
      inches: format(total.mod(12)),
    }
  }
  function showWeight(unit: WeightUnit) {
    if (!kg || errors.weight || unit === input.weightUnit) return input.weight
    return format(
      unit === "kg" ? kg : imperial(kg, KG_PER_POUND, limits.weight)
    )
  }
  const metric =
    cm && kg && !Object.keys(errors).length ? { cm, kg } : undefined
  return { metric, errors, showHeight, showWeight }
}
