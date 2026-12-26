/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export type System = "metric" | "us"

export function example(system: System, lang: string) {
  const metric = system === "metric"
  return {
    area: metric ? "20" : "200",
    length: metric ? "600" : "24",
    width: metric ? "300" : "12",
    joint: metric ? "3" : (0.125).toLocaleString(lang),
    depth: metric ? "10" : (0.375).toLocaleString(lang),
    factor: (1.6).toLocaleString(lang),
    bag: metric ? "5" : "10",
    waste: "10",
  }
}

type Plan = ReturnType<typeof example>
export type Field = keyof Plan
type Errors = Partial<Record<Field, "positive" | "negative" | "invalid">>

// Keep exact products of 12-character inputs until the final bag division.
const D = Decimal.clone({ precision: 120 })

export function estimate(plan: Plan, system: System, lang: string) {
  const errors: Errors = {}
  function read(key: Field) {
    const text = plan[key].trim()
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
  const area = read("area"),
    length = read("length"),
    width = read("width")
  const joint = read("joint"),
    depth = read("depth"),
    factor = read("factor")
  const bag = read("bag"),
    waste = read("waste")
  if (
    !area ||
    !length ||
    !width ||
    !joint ||
    !depth ||
    !factor ||
    !bag ||
    !waste
  )
    return { errors }

  // (L + W) × joint width × depth × factor / (L × W) in kg/m².
  // For lb/ft², the length ratio leaves one inch and the area is in ft².
  let mass = length.plus(width).times(joint).times(depth).times(factor)
  let surface = length.times(width)
  if (system === "us") {
    mass = mass.times("25.4").times("0.09290304")
    surface = surface.times("0.45359237")
  }
  const required = mass.times(area).times(waste.plus(100)).div(100)
  const order = required.div(surface.times(bag)).ceil()
  const total = required.div(surface)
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

  // If rounding would imply a different number of bags, show the exact boundary.
  const capacity = bag.times(order)
  const previous = capacity.minus(bag)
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
      bag: format(bag),
      total: totalText,
      base: waste.isZero()
        ? totalText
        : format(rounded(mass.times(area).div(surface))),
      rate: format(rounded(mass.div(surface))),
      coverage: format(rounded(surface.times(bag).div(mass))),
    },
  }
}
