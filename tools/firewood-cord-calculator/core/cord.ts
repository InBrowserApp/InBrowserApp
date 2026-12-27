/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 112 })
export const meters = { ft: "0.3048", in: "0.0254", m: "1", cm: "0.01" }
const foot = new D(meters.ft).pow(3)
const cord = foot.times(128)
export const dimensions = ["length", "height", "depth"] as const
type Dimension = (typeof dimensions)[number]
export type Units = Record<Dimension, keyof typeof meters>
export const defaultUnits: Units = { length: "ft", height: "ft", depth: "in" }
export const example = {
  length: "8",
  height: "4",
  depth: "16",
  rows: "1",
  price: "",
}
export const blank = { length: "", height: "", depth: "", rows: "1", price: "" }
type Values = typeof example
type ErrorKey = "tooLong" | "number" | "whole" | "positive" | "nonnegative"

export function calculate(values: Values, units: Units, lang: string) {
  const errors: Partial<Record<keyof Values, ErrorKey>> = {}
  function read(key: keyof Values) {
    const text = values[key].trim()
    if (!text) return
    if (text.length > 24) {
      errors[key] = "tooLong"
      return
    }
    const parsed = parseDecimalText(
      text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid" || /e/i.test(parsed.value)) {
      errors[key] = key === "rows" ? "whole" : "number"
      return
    }
    const value = new D(parsed.value)
    if (key === "rows" && (!value.isInteger() || value.lte(0)))
      errors[key] = "whole"
    else if (key === "price" && value.lt(0)) errors[key] = "nonnegative"
    else if (key !== "price" && value.lte(0)) errors[key] = "positive"
    else return value.abs()
    return undefined
  }
  const [length, height, depth] = dimensions.map((k) =>
    read(k)?.times(meters[units[k]])
  )
  const rows = read("rows")
  const price = read("price")
  if (!length || !height || !depth || !rows) return { errors }
  const volume = length.times(height).times(depth).times(rows)
  function format(value: Decimal, money = false) {
    if (value.e > 15 || value.e < -6) return value.toExponential(5)
    return new Intl.NumberFormat(lang, {
      minimumFractionDigits: money ? 2 : 0,
      maximumFractionDigits: Math.max(money ? 2 : 4, 2 - value.e),
    }).format(value.toString() as `${number}`)
  }
  return {
    errors,
    result: {
      cords: format(volume.div(cord)),
      feet: format(volume.div(foot)),
      meters: format(volume),
      perCord: price && format(price.times(cord).div(volume), true),
      perMeter: price && format(price.div(volume), true),
    },
  }
}
