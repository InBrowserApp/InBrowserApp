import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 64 })
const pi = D.acos(-1)
export const lengths = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
}
export const units = {
  "m²": 1,
  "ft²": 0.09290304,
  "cm²": 0.0001,
  "mm²": 0.000001,
  "in²": 0.00064516,
  "yd²": 0.83612736,
  ha: 10000,
  acre: 4046.8564224,
  "km²": 1000000,
  "mi²": 2589988.110336,
}
export const symbols = {
  length: "L",
  width: "w",
  side: "s",
  base: "b",
  otherBase: "a",
  height: "h",
  diameter: "d",
  horizontal: "x",
  vertical: "y",
}
type Field = keyof typeof symbols
export type Measurement = { text: string; unit: keyof typeof lengths }
export type Dimensions = Record<Field, Measurement>
export const shapes = {
  rectangle: { fields: ["length", "width"], formula: "L × w" },
  square: { fields: ["side"], formula: "s²" },
  triangle: { fields: ["base", "height"], formula: "b × h / 2" },
  parallelogram: { fields: ["base", "height"], formula: "b × h" },
  trapezoid: {
    fields: ["base", "otherBase", "height"],
    formula: "(a + b) × h / 2",
  },
  circle: { fields: ["diameter"], formula: "πd² / 4" },
  ellipse: { fields: ["horizontal", "vertical"], formula: "πxy / 4" },
} satisfies Record<string, { fields: Field[]; formula: string }>
export type Shape = keyof typeof shapes
export function calculate(shape: Shape, input: Dimensions, lang: string) {
  const fields: Field[] = shapes[shape].fields
  const errors: Field[] = []
  const values: Decimal[] = []
  for (const key of fields) {
    const { text, unit } = input[key]
    const raw = text.trim()
    if (!raw) continue
    const parsed =
      raw.length <= 24 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    const value = parsed?.kind === "valid" ? new D(parsed.value) : null
    if (!value?.gt(0)) errors.push(key)
    else values.push(value.times(lengths[unit]))
  }
  if (values.length !== fields.length) return { fields, errors }
  const a = values[0]!
  const b = values[1]!
  function area() {
    switch (shape) {
      case "rectangle":
      case "parallelogram":
        return a.times(b)
      case "square":
        return a.pow(2)
      case "triangle":
        return a.times(b).div(2)
      case "trapezoid":
        return a.plus(b).times(values[2]!).div(2)
      case "circle":
        return pi.times(a.pow(2)).div(4)
      case "ellipse":
        return pi.times(a).times(b).div(4)
    }
  }
  return { fields, errors, area: area() }
}
