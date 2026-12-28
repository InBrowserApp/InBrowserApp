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
export const shapes = [
  "box",
  "cube",
  "cylinder",
  "sphere",
  "cone",
  "pyramid",
] as const
export type Shape = (typeof shapes)[number]
export type Round = "radius" | "diameter"
export const symbols = {
  length: "l",
  width: "w",
  height: "h",
  side: "a",
  diameter: "d",
  radius: "r",
}
export type Field = keyof typeof symbols
export type Measurement = {
  text: string
  unit: keyof typeof lengths
  converted?: Decimal
}
export type Dimensions = Record<Field, Measurement>

const D = Decimal.clone({ precision: 90 })
export const pi = D.acos(-1)

function read(field: Measurement, lang: string) {
  // A converted length may need more characters than the user's original input.
  if (field.converted) return field.converted
  const raw = field.text.trim()
  if (raw.length > 24 || /[eE]/.test(raw)) return null
  const parsed = parseDecimalText(
    raw.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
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

export function readDimensions(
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
  if (values.diameter) values.radius = values.diameter.div(2)
  return { fields, errors, values }
}

export function formatMeasurement(
  value: Decimal,
  lang: string,
  useGrouping?: boolean
) {
  const n = value.toSignificantDigits(12)
  return n.toNumber().toLocaleString(lang, {
    useGrouping,
    maximumSignificantDigits: 12,
    notation: n.e < -6 || n.e >= 15 ? "scientific" : "standard",
  })
}
