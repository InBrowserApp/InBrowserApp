/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type System = "metric" | "us"
export function example(system: System) {
  return system === "metric"
    ? {
        length: "5",
        width: "4",
        long: "200",
        short: "100",
        waste: "10",
        base: "100",
        bed: "25",
      }
    : {
        length: "12",
        width: "10",
        long: "8",
        short: "4",
        waste: "10",
        base: "4",
        bed: "1",
      }
}
type Plan = ReturnType<typeof example>
export type Field = keyof Plan
type Errors = Partial<Record<Field, "positive" | "negative" | "invalid">>

export function isOptional(key: Field) {
  return key === "base" || key === "bed" || key === "waste"
}

// Leave enough precision for products of 12-digit inputs at whole-paver boundaries.
const D = Decimal.clone({ precision: 96 })
export function estimate(plan: Plan, system: System, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const text = plan[key].trim()
    const optional = isOptional(key)
    if (!text) return optional ? new D(0) : undefined
    const parsed =
      text.length > 48 || text.replace(/[^\p{Nd}]/gu, "").length > 12
        ? null
        : parseDecimalText(
            text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
            lang,
            { allowGrouping: false }
          )
    if (parsed?.kind !== "valid" || /[eE]/.test(parsed.value)) {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (optional) {
      if (value.lt(0)) errors[key] = "negative"
    } else if (value.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : value
  }
  const length = read("length"),
    width = read("width"),
    long = read("long"),
    short = read("short"),
    waste = read("waste"),
    base = read("base"),
    bed = read("bed")
  if (!length || !width || !long || !short || !waste || !base || !bed)
    return { errors }
  const metric = system === "metric"
  const area = length.times(width)
  const surface = area.times(metric ? 1000000 : 144)
  const moduleArea = long.times(short)
  const normal = new Intl.NumberFormat(lang, { maximumFractionDigits: 3 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  function format(value: Decimal) {
    return (value.lt(0.01) ? small : normal).format(
      value.toFixed() as `${number}`
    )
  }
  function volume(depth: Decimal) {
    const v = area.times(depth).div(metric ? 1000 : 12)
    return metric
      ? format(v) + " m³"
      : format(v) + " ft³ (" + format(v.div(27)) + " yd³)"
  }
  return {
    errors,
    result: {
      order: format(
        surface.times(waste.plus(100)).div(moduleArea.times(100)).ceil()
      ),
      bare: format(surface.div(moduleArea).ceil()),
      area: format(area) + (metric ? " m²" : " ft²"),
      gravel: volume(base),
      sand: volume(bed),
      edge: format(length.plus(width).times(2)) + (metric ? " m" : " ft"),
    },
  }
}
