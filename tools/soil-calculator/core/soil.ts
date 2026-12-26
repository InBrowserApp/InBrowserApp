/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

// Work in centimeters and liters so whole bags stay exact at unit boundaries.
const cm = { cm: 1, m: 100, ft: 30.48, in: 2.54 }
const liters = { L: 1, "ft³": 28.316846592, "m³": 1000, "yd³": 764.554857984 }
const D = Decimal.clone({ precision: 96 })
const pi = D.acos(-1)
type Dimension = "length" | "width" | "depth" | "top" | "bottom"
export type Field = Dimension | "count" | "bag"
export type Input = Record<Field, string> & {
  shape: "bed" | "pot"
  units: Record<Dimension, keyof typeof cm> & { bag: "L" | "ft³" }
}
export const dimensions = Object.keys(cm)
export const example: Input = {
  shape: "bed",
  length: "120",
  width: "80",
  depth: "25",
  top: "30",
  bottom: "20",
  count: "1",
  bag: "40",
  units: {
    length: "cm",
    width: "cm",
    depth: "cm",
    top: "cm",
    bottom: "cm",
    bag: "L",
  },
}

export function calculate(input: Input, lang: string) {
  const errors: Partial<Record<Field, "positive" | "integer">> = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length <= 12 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const value = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (
      value?.gt(0) &&
      (key !== "count" || (value.isInteger() && value.lte(9999)))
    )
      return value
    errors[key] = key === "count" ? "integer" : "positive"
    return undefined
  }
  function measure(key: Dimension) {
    return read(key)?.times(cm[input.units[key]])
  }
  const depth = measure("depth")
  const count = read("count")
  const bag = read("bag")
  let area
  if (input.shape === "bed") {
    const length = measure("length")
    const width = measure("width")
    if (length && width) area = length.times(width)
  } else {
    const top = measure("top")
    const bottom = input.bottom.trim() ? measure("bottom") : top
    // Mean cross-sectional area of a conical frustum, including a cylinder.
    if (top && bottom)
      area = top
        .pow(2)
        .plus(top.times(bottom))
        .plus(bottom.pow(2))
        .times(pi)
        .div(12)
  }
  if (!area || !depth || !count) return { errors, result: null }
  const total = area.times(depth).times(count).div(1000)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
  const display = (n: Decimal) =>
    (n.lt(0.01) ? small : format).format(n.toFixed() as `${number}`)
  let lowerBound: Decimal | undefined
  let order
  if (bag) {
    const unit = input.units.bag
    const size = bag.times(liters[unit])
    const bags = total.div(size).ceil()
    const left = bags.times(size).minus(total).div(liters[unit])
    // Rounding can otherwise show a full bag left over after rounding up.
    const almostFull = display(left) === display(bag)
    if (almostFull && bags.gt(1)) lowerBound = bags.minus(1).times(bag)
    const remaining = almostFull ? "< " + exact(bag) : display(left)
    order = { bags: display(bags), left: remaining + " " + unit }
  }
  function exact(n: Decimal) {
    return new Intl.NumberFormat(lang, { maximumFractionDigits: 12 }).format(
      n.toFixed() as `${number}`
    )
  }
  const rows = Object.entries(liters).map(([unit, factor]) => ({
    unit,
    value:
      lowerBound && unit === input.units.bag
        ? "> " + exact(lowerBound)
        : display(total.div(factor)),
  }))
  return { errors, result: { rows, order } }
}
