/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type System = "metric" | "us"

export function example(system: System, lang: string) {
  const metric = system === "metric"
  return {
    length: metric ? "12" : "40",
    width: metric ? "6" : (0.25).toLocaleString(lang),
    depth: metric ? "4" : (0.125).toLocaleString(lang),
    diameter: metric ? "6" : (0.25).toLocaleString(lang),
    size: metric ? "300" : (10.1).toLocaleString(lang),
    waste: "10",
  }
}

export const shapes = ["rectangle", "triangle", "round"] as const
export type Shape = (typeof shapes)[number]
type Plan = ReturnType<typeof example>
export type Field = keyof Plan
type Errors = Partial<Record<Field, "positive" | "negative" | "invalid">>

// Avoid rounding intermediate volumes at a cartridge boundary.
const D = Decimal.clone({ precision: 120 })

export function estimate(
  plan: Plan,
  system: System,
  lang: string,
  shape: Shape
) {
  const errors: Errors = {}
  function read(key: Field) {
    const text = plan[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return key === "waste" ? new D(0) : undefined
    const parsed =
      text.length <= 12 && !/[eE]/.test(text)
        ? parseDecimalText(text, lang, { allowGrouping: false })
        : null
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (key === "waste") {
      if (value.lt(0)) errors[key] = "negative"
    } else if (value.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : value
  }
  const length = read("length")
  const size = read("size")
  const waste = read("waste")
  let area: Decimal
  if (shape === "round") {
    const diameter = read("diameter")
    if (!diameter) return { errors }
    area = diameter.pow(2).times(D.acos(-1)).div(4)
  } else {
    const width = read("width")
    const depth = read("depth")
    if (!width || !depth) return { errors }
    area = width.times(depth)
    if (shape === "triangle") area = area.div(2)
  }
  if (!length || !size || !waste) return { errors }
  // One mm² over one m is one mL. In US units 128 fl oz occupy 231 in³.
  const numerator = system === "metric" ? area : area.times(12 * 128)
  const divisor = system === "metric" ? 1 : 231
  const base = numerator.times(length)
  const required = base.times(waste.plus(100)).div(100)
  const order = required.div(size.times(divisor)).ceil()
  const total = required.div(divisor)
  const localized = new Intl.NumberFormat(lang, { maximumFractionDigits: 12 })
  function format(value: Decimal) {
    if (value.dp() > 12)
      return value
        .toNumber()
        .toLocaleString(lang, { maximumSignificantDigits: 3 })
    return localized.format(value.toFixed() as `${number}`)
  }
  function rounded(value: Decimal) {
    return value.lt(0.01) ? value.toSD(3) : value.toDP(3)
  }

  // If rounding would imply a different number of cartridges, show the exact boundary.
  const capacity = size.times(order)
  const previous = capacity.minus(size)
  const displayed = total.eq(capacity) ? capacity : rounded(total)
  const totalText = displayed.lte(previous)
    ? "> " + format(previous)
    : displayed.gt(capacity)
      ? "≤ " + format(capacity)
      : format(displayed)
  return {
    errors,
    result: {
      order: format(order),
      size: format(size),
      total: totalText,
      base: waste.isZero() ? totalText : format(rounded(base.div(divisor))),

      coverage: format(rounded(size.times(divisor).div(numerator))),
    },
  }
}
