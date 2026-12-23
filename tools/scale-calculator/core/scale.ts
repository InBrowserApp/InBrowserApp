import {
  parseFraction,
  divideFractions,
  multiplyFractions,
  fraction,
  formatFraction,
  type Fraction,
} from "@workspace/fraction-math"

// Micrometres keep both international feet and metric lengths integral.
const units = {
  mm: 1000n,
  cm: 10000n,
  m: 1000000n,
  km: 1000000000n,
  in: 25400n,
  ft: 304800n,
  yd: 914400n,
  mi: 1609344000n,
}
export type Unit = keyof typeof units
export const symbols = Object.keys(units) as Unit[]
export const modes = ["real", "drawing", "scale"] as const
export type Mode = (typeof modes)[number]
export type Field = "drawing" | "real" | "left" | "right"
export type Data = Record<Field, string> & {
  carried?: Partial<Record<Field, string>>
  mode: Mode
  drawingUnit: Unit
  realUnit: Unit
}
export const example: Data = {
  drawing: "8",
  real: "4",
  drawingUnit: "cm",
  realUnit: "m",
  left: "1",
  right: "50",
  mode: "real",
}
export const blank = { drawing: "", real: "", left: "", right: "" }

function length(value: Fraction, lang: string, unit: Unit) {
  const exact = formatFraction(value)
  const number = Number(value.numerator) / Number(value.denominator)
  if (!Number.isFinite(number) || number === 0)
    return { value: exact + " " + unit, exact: "", raw: exact }
  const decimal = number.toLocaleString(lang, {
    maximumSignificantDigits: 12,
    useGrouping: false,
    notation: number < 1e-6 || number >= 1e12 ? "scientific" : "standard",
  })
  const same = parseFraction(decimal, lang)
  const rounded =
    same.kind !== "valid" ||
    same.value.numerator * value.denominator !==
      value.numerator * same.value.denominator
  return {
    value: (rounded ? "≈ " : "") + decimal + " " + unit,
    exact: rounded ? exact + " " + unit : "",
    raw: rounded ? exact : decimal,
  }
}
export function calculate(data: Data, lang: string) {
  const { mode, drawingUnit, realUnit } = data
  const errors: Partial<Record<Field, boolean>> = {}
  const text = { ...blank }
  function read(key: Field) {
    const raw = data[key]
    // Exact results can be longer than the manually entered operands.
    const parsed =
      raw.length <= 64 || data.carried?.[key] === raw
        ? parseFraction(raw, lang)
        : null
    if (parsed?.kind === "empty") return null
    if (parsed?.kind !== "valid" || parsed.value.numerator <= 0n) {
      errors[key] = true
      return null
    }
    text[key] = parsed.text
    return parsed.value
  }
  const drawing = mode === "drawing" ? null : read("drawing")
  const real = mode === "real" ? null : read("real")
  const left = mode === "scale" ? null : read("left")
  const right = mode === "scale" ? null : read("right")
  const conversion = fraction(units[drawingUnit], units[realUnit])
  if (drawing && real) {
    const ratio = multiplyFractions(divideFractions(drawing, real), conversion)
    const a = String(ratio.numerator),
      b = String(ratio.denominator)
    return {
      errors,
      text,
      result: {
        value: a + " : " + b,
        exact: "",
        fields: { left: a, right: b },
      },
    }
  }
  if (left && right) {
    const factor = multiplyFractions(divideFractions(right, left), conversion)
    const output = drawing
      ? length(multiplyFractions(drawing, factor), lang, realUnit)
      : real
        ? length(divideFractions(real, factor), lang, drawingUnit)
        : null
    if (output)
      return {
        errors,
        text,
        result: { ...output, fields: { [mode]: output.raw } },
      }
  }
  return { errors, text, result: null }
}
