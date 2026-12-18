import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 64 })
export const fields = ["density", "mass", "volume"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
// Normalize to grams and cubic centimeters.
const pound = new D("453.59237")
const inch = new D("2.54").pow(3)
const foot = inch.mul(1728)
const gallon = inch.mul(231)
export const units: Record<Field, Record<string, Decimal.Value>> = {
  density: {
    "g/cm³": 1,
    "kg/m³": 0.001,
    "lb/ft³": pound.div(foot),
    "g/mL": 1,
    "g/L": 0.001,
    "kg/L": 1,
    "mg/mL": 0.001,
    "lb/in³": pound.div(inch),
    "lb/US gal": pound.div(gallon),
  },
  mass: { g: 1, kg: 1000, lb: pound, mg: 0.001, t: 1e6, oz: pound.div(16) },
  volume: {
    "cm³": 1,
    L: 1000,
    "m³": 1e6,
    mL: 1,
    "mm³": 0.001,
    "in³": inch,
    "ft³": foot,
    "US gal": gallon,
  },
}
export const formula = {
  density: "ρ = m / V",
  mass: "m = ρ × V",
  volume: "V = m / ρ",
}
function read(raw: string, lang: string) {
  const text = raw.trim()
  if (text.length > 20 || /e/i.test(text)) return null
  const options = { allowGrouping: false }
  const parsed = parseDecimalText(text, lang, options)
  if (parsed.kind === "valid") return new D(parsed.value)
  // Don't reinterpret an ambiguous localized thousands group as a decimal.
  if (
    /^\+?[1-9]\d{0,2}\.\d{3}$/.test(text) &&
    parseDecimalText(text, lang).kind === "valid"
  )
    return null
  const decimal = parseDecimalText(text, "en", options)
  return decimal.kind === "valid" ? new D(decimal.value) : null
}

function format(amount: Decimal, lang: string) {
  const rounded = amount.toSignificantDigits(10)
  return rounded.toNumber().toLocaleString(lang, {
    useGrouping: false,
    maximumSignificantDigits: 10,
    notation: rounded.e < -5 || rounded.e >= 12 ? "scientific" : "standard",
  })
}

export function calculate(
  target: Field,
  values: Values,
  selected: Values,
  lang: string
) {
  const invalid: Field[] = []
  const known: Partial<Record<Field, Decimal>> = {}
  for (const k of fields) {
    if (k === target || !values[k].trim()) continue
    const value = read(values[k], lang)
    if (!value || value.lte(0)) invalid.push(k)
    else known[k] = value.mul(units[k][selected[k]]!)
  }
  if (Object.keys(known).length !== 2) return { invalid }
  const { mass, volume, density } = known
  const amount =
    target === "density"
      ? mass!.div(volume!)
      : target === "mass"
        ? density!.mul(volume!)
        : mass!.div(density!)
  const convert = (unit: string) =>
    format(amount.div(units[target][unit]!), lang)
  const alternatives = Object.keys(units[target])
    .filter((u) => u !== selected[target])
    .slice(0, 2)
  return {
    invalid,
    result: convert(selected[target]),
    alternatives: alternatives.map((u) => convert(u) + " " + u),
  }
}
