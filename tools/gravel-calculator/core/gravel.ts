/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const lengths = {
  m: 1,
  cm: 0.01,
  mm: 0.001,
  ft: 0.3048,
  in: 0.0254,
  yd: 0.9144,
}
const areas = { "m²": 1, "ft²": 0.09290304, "yd²": 0.83612736 }
const cubicFoot = 0.028316846592
const pound = 0.45359237
export const shapes = ["rectangle", "known"] as const
export const options = {
  length: Object.keys(lengths),
  width: Object.keys(lengths),
  depth: Object.keys(lengths),
  area: Object.keys(areas),
  density: ["kg/m³", "lb/ft³"],
  price: ["t", "ton", "m³", "yd³"],
}
export type Field = keyof typeof options | "extra"
export type Input = Record<Field, string> & {
  shape: (typeof shapes)[number]
  units: Record<"length" | "width" | "depth", keyof typeof lengths> & {
    area: keyof typeof areas
    density: "kg/m³" | "lb/ft³"
    price: "t" | "ton" | "m³" | "yd³"
  }
}
export const example: Input = {
  shape: "rectangle",
  length: "5",
  width: "4",
  area: "",
  depth: "5",
  density: "1600",
  extra: "10",
  price: "",
  units: {
    length: "m",
    width: "m",
    area: "m²",
    depth: "cm",
    density: "kg/m³",
    price: "t",
  },
}
const D = Decimal.clone({ precision: 96 })
export function calculate(input: Input, lang: string) {
  const errors: Partial<Record<Field, "invalid" | "positive" | "percent">> = {}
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
    if (key === "extra") {
      if (n.lt(0) || n.gt(100)) errors[key] = "percent"
    } else if (n.lte(0)) errors[key] = "positive"
    return errors[key] ? undefined : n
  }
  function length(key: "length" | "width" | "depth") {
    return read(key)?.times(lengths[input.units[key]])
  }
  const depth = length("depth")
  const extra = read("extra")
  const density = read("density")
  const price = read("price")
  let area
  if (input.shape === "known")
    area = read("area")?.times(areas[input.units.area])
  else {
    const l = length("length"),
      w = length("width")
    if (l && w) area = l.times(w)
  }
  if (!area || !depth || errors.extra) return { errors, result: null }
  const volume = area
    .times(depth)
    .times(new D(extra ?? 0).plus(100))
    .div(100)
  const feet = volume.div(cubicFoot)
  const kg =
    input.units.density === "kg/m³"
      ? density?.times(volume)
      : density?.times(feet).times(pound)
  const quantities = {
    "m³": volume,
    "yd³": feet.div(27),
    "ft³": feet,
    t: kg?.div(1000),
    ton: kg?.div(907.18474),
    kg,
  }
  const cost = quantities[input.units.price]?.times(price ?? 0)
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 4 })
  const small = new Intl.NumberFormat(lang, { maximumSignificantDigits: 4 })
  const money = new Intl.NumberFormat(lang, {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
  const display = (n: Decimal, f = format) =>
    (n.lt(0.01) ? small : f).format(n.toFixed() as `${number}`)
  const rows = Object.entries(quantities).map(([unit, n]) => ({
    unit,
    value: n && display(n),
  }))
  return {
    errors,
    result: { rows, cost: price && cost ? display(cost, money) : undefined },
  }
}
