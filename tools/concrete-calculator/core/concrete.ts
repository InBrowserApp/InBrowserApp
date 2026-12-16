/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const lengths = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144,
}
export const yields = { L: 0.001, "ft³": 0.028316846592 }
export const volumes = { "m³": 1, "yd³": 0.764554857984, "ft³": yields["ft³"] }
export const shapes = ["rectangle", "cylinder"] as const
type Dimension = "length" | "width" | "depth" | "diameter"
export type Field = Dimension | "quantity" | "extra" | "yield"
export type Input = Record<Field, string> & {
  shape: (typeof shapes)[number]
  units: Record<Dimension, keyof typeof lengths> & {
    yield: keyof typeof yields
  }
}
export const example: Input = {
  shape: "rectangle",
  length: "4",
  width: "3",
  depth: "10",
  diameter: "",
  quantity: "1",
  extra: "10",
  yield: "",
  units: { length: "m", width: "m", depth: "cm", diameter: "cm", yield: "L" },
}
// Keep mixed-unit products exact through division by the bag yield.
const D = Decimal.clone({ precision: 96 })
const pi = D.acos(-1)

export function calculate(input: Input, lang: string) {
  const errors: Partial<
    Record<Field, "invalid" | "positive" | "integer" | "percent">
  > = {}
  function read(key: Field) {
    const raw = input[key].trim()
    if (!raw) return
    const parsed =
      raw.length > 12 || /[eE]/.test(raw)
        ? null
        : parseDecimalText(raw, lang, { allowGrouping: false })
    if (parsed?.kind !== "valid") {
      errors[key] = "invalid"
      return
    }
    const n = new D(parsed.value)
    if (key === "quantity") {
      if (n.lte(0) || !n.isInteger()) errors[key] = "integer"
    } else if (key === "extra") {
      if (n.lt(0) || n.gt(100)) errors[key] = "percent"
    } else if (n.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : n
  }
  function dimension(key: Dimension) {
    return read(key)?.times(lengths[input.units[key]])
  }
  const depth = dimension("depth")
  const quantity = read("quantity")
  const extra = read("extra")
  const perBag = read("yield")?.times(yields[input.units.yield])
  let area
  if (input.shape === "rectangle") {
    const length = dimension("length")
    const width = dimension("width")
    if (length && width) area = length.times(width)
  } else {
    area = dimension("diameter")?.div(2).pow(2).times(pi)
  }
  if (!depth || !quantity || !extra || !area) return { errors, result: null }
  const net = area.times(depth).times(quantity)
  const order = net.times(extra.plus(100)).div(100)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
  const display = (n: Decimal) =>
    (n.lt(0.01) ? small : format).format(n.toFixed() as `${number}`)
  const rows = Object.entries(volumes).map(([unit, factor]) => ({
    unit,
    net: display(net.div(factor)),
    order: display(order.div(factor)),
  }))
  const bags = perBag ? display(order.div(perBag).ceil()) : undefined
  return { errors, result: { rows, bags } }
}
