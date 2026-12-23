import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const materials = {
  steel: 7850,
  stainless: 7950,
  aluminum: 2700,
  copper: 8960,
  brass: 8500,
}
export const units = { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 }
export const profiles = {
  plate: ["width", "thickness", "length"],
  bar: ["diameter", "length"],
  tube: ["diameter", "wall", "length"],
  box: ["width", "height", "wall", "length"],
} as const
export type Shape = keyof typeof profiles
type Dimension = (typeof profiles)[Shape][number]
type Unit = keyof typeof units
export type Field = Dimension | "density" | "count"
export type Values = Record<Field, string>
export type Units = Record<Dimension, Unit>
const D = Decimal.clone({ precision: 64 })
const pi = D.acos(-1)

export function calculate(
  shape: Shape,
  input: Values,
  selected: Units,
  lang: string
) {
  const errors: Partial<Record<Field, "invalid" | "integer" | "tooThick">> = {}
  const fields: Field[] = [...profiles[shape], "density", "count"]
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const text = input[key].trim()
    if (!text) continue
    const parsed =
      text.length > 24 || /[eE]/.test(text)
        ? null
        : parseDecimalText(text, lang, { allowGrouping: false })
    const value = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (
      !value?.gt(0) ||
      (key === "count" && (!value.isInteger() || value.gt(1000000)))
    ) {
      errors[key] = key === "count" ? "integer" : "invalid"
      continue
    }
    values[key] =
      key === "count" || key === "density"
        ? value
        : value.mul(units[selected[key]])
  }
  const { width, height, thickness, diameter, wall, length, density, count } =
    values
  if (
    wall &&
    [width, height, diameter].some((side) => side && wall.mul(2).gte(side))
  )
    errors.wall = "tooThick"
  if (errors.wall || fields.some((k) => !values[k]))
    return { errors, result: null }
  // Factored hollow areas avoid subtracting nearly equal areas for thin walls.
  const area = {
    plate: () => width!.mul(thickness!),
    bar: () => pi.mul(diameter!.pow(2)).div(4),
    tube: () => pi.mul(wall!).mul(diameter!.minus(wall!)),
    box: () => wall!.mul(2).mul(width!.plus(height!).minus(wall!.mul(2))),
  }[shape]()
  const linear = area.mul(density!)
  const each = linear.mul(length!)
  const total = each.mul(count!)
  const pounds = (kg: Decimal) => kg.div("0.45359237")
  return {
    errors,
    result: {
      total: [total, pounds(total)],
      each: [each, pounds(each)],
      linear: [linear, pounds(linear.mul(units.ft))],
    },
  }
}
