import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 80 })
export const materials = {
  steel: 12,
  aluminum: 25,
  copper: 17,
  brass: 19,
  glass: 9,
  concrete: 12,
}
export const mm = { m: 1000, cm: 10, mm: 1, in: 25.4, ft: 304.8 }
export const minimum = { "°C": -273.15, "°F": -459.67, K: 0 }
export const blank = { length: "", start: "", end: "", coefficient: "" }
export type Field = keyof typeof blank
export type Settings = {
  material: keyof typeof materials | "custom"
  lengthUnit: keyof typeof mm
  temperature: keyof typeof minimum
}
export const defaults: Settings = {
  material: "steel",
  lengthUnit: "m",
  temperature: "°C",
}

function read(raw: string, lang: string) {
  const trimmed = raw.trim()
  if (trimmed.length > 16) return null
  const text = trimmed
    .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC"))
    .replace(/[๐-๙]/g, (c) => String(c.charCodeAt(0) - 0xe50))
    .replaceAll("−", "-")
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (parsed.kind !== "valid") return null
  const value = new D(parsed.value)
  if (!value.isZero() && (value.abs().lt("1e-16") || value.abs().gt("1e16")))
    return null
  return value
}

export function calculate(
  input: typeof blank,
  settings: Settings,
  lang: string
) {
  const { material, lengthUnit, temperature } = settings
  const values: Partial<Record<Field, Decimal>> = {}
  const errors: Partial<Record<Field, "invalid" | "cold" | "positive">> = {}
  for (const k of Object.keys(blank) as Field[]) {
    if (k === "coefficient" && material !== "custom") {
      values.coefficient = new D(materials[material])
      continue
    }
    if (!input[k].trim()) continue
    const value = read(input[k], lang)
    if (!value) errors[k] = "invalid"
    else if (k === "length" && value.lte(0)) errors[k] = "positive"
    else if ((k === "start" || k === "end") && value.lt(minimum[temperature]))
      errors[k] = "cold"
    else values[k] = value
  }
  const { length, start, end, coefficient } = values
  if (!length || !start || !end || !coefficient) return { errors }
  const delta = end.minus(start)
  // Divide only after multiplying so a Fahrenheit interval cannot round a complete contraction up.
  const fahrenheit = temperature === "°F"
  const difference = fahrenheit ? delta.times(5).div(9) : delta
  const change = length
    .times(coefficient)
    .times(delta)
    .times(fahrenheit ? 5 : 1)
    .div(fahrenheit ? 9e6 : 1e6)
  const final = length.plus(change)
  if (final.lte(0)) return { errors, range: true }
  const metric = change.times(mm[lengthUnit])
  function format(v: Decimal, unit: string, signed = true) {
    const rounded = v.toSignificantDigits(12)
    return (
      (rounded.toNumber() || 0).toLocaleString(lang, {
        useGrouping: false,
        maximumSignificantDigits: 12,
        signDisplay: signed ? "exceptZero" : "auto",
        notation: rounded.e < -5 || rounded.e >= 12 ? "scientific" : "standard",
      }) +
      " " +
      unit
    )
  }
  return {
    errors,
    result: {
      change: format(metric, "mm") + " / " + format(metric.div(25.4), "in"),
      final: format(final, lengthUnit, false),
      difference: format(difference, "K"),
    },
  }
}
