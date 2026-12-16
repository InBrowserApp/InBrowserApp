import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const lengths = {
  mm: 0.1,
  cm: 1,
  m: 100,
  in: 2.54,
  ft: 30.48,
  yd: 91.44,
}
export const units = {
  "cm³": 1,
  "m³": 1000000,
  L: 1000,
  "in³": 16.387064,
  "ft³": 28316.846592,
  "yd³": 764554.857984,
  us: 3785.411784,
  imperial: 4546.09,
}
export const formulas = {
  box: "l × w × h",
  cube: "a³",
  cylinder: "πr²h",
  sphere: "4πr³ / 3",
  cone: "πr²h / 3",
  pyramid: "a²h / 3",
}
export type Shape = keyof typeof formulas
export type Round = "radius" | "diameter"
export const symbols = {
  length: "l",
  width: "w",
  height: "h",
  side: "a",
  diameter: "d",
  radius: "r",
}
type Field = keyof typeof symbols
export type Measurement = {
  text: string
  unit: keyof typeof lengths
  converted?: Decimal
}
export type Dimensions = Record<Field, Measurement>

const D = Decimal.clone({ precision: 90 })
const pi = D.acos(-1)

function read(field: Measurement, lang: string) {
  // A converted length may need more characters than the user's original input.
  if (field.converted) return field.converted
  const raw = field.text.trim()
  if (raw.length > 24 || /[eE]/.test(raw)) return null
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const n = new D(parsed.value)
  return n.gt(0) ? n : null
}

export function convertRound(
  field: Measurement,
  target: Round,
  lang: string
): Measurement {
  const value = read(field, lang)
  if (!value) return field
  const converted = target === "radius" ? value.div(2) : value.times(2)
  const separator = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((part) => part.type === "decimal")!.value
  return {
    text: converted.toFixed().replace(".", separator),
    unit: field.unit,
    converted,
  }
}

export function calculate(
  shape: Shape,
  round: Round,
  input: Dimensions,
  lang: string
) {
  const fields: Field[] = {
    box: ["length", "width", "height"],
    cube: ["side"],
    cylinder: [round, "height"],
    sphere: [round],
    cone: [round, "height"],
    pyramid: ["side", "height"],
  }[shape] as Field[]
  const errors: Field[] = []
  const values: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    const field = input[key]
    if (!field.text.trim()) continue
    const value = read(field, lang)
    if (value) values[key] = value.times(lengths[field.unit])
    else errors.push(key)
  }
  if (fields.some((key) => !values[key])) return { fields, errors }
  const { length, width, side, height, diameter, radius } = values
  function volume() {
    switch (shape) {
      case "box":
        return length!.times(width!).times(height!)
      case "cube":
        return side!.pow(3)
      case "pyramid":
        return side!.pow(2).times(height!).div(3)
      default: {
        const r = radius ?? diameter!.div(2)
        if (shape === "sphere") return pi.times(r.pow(3)).times(4).div(3)
        const cylinder = pi.times(r.pow(2)).times(height!)
        return shape === "cone" ? cylinder.div(3) : cylinder
      }
    }
  }
  return { fields, errors, volume: volume() }
}
