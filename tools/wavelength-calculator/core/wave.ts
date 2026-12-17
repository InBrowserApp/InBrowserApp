import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 56 })
export const fields = ["wavelength", "frequency", "speed"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const units: Record<Field, Record<string, number>> = {
  wavelength: {
    nm: 1e-9,
    µm: 1e-6,
    mm: 0.001,
    cm: 0.01,
    m: 1,
    km: 1000,
    in: 0.0254,
    ft: 0.3048,
  },
  frequency: { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9, THz: 1e12 },
  speed: { "m/s": 1, "km/s": 1000, "ft/s": 0.3048 },
}
export const presets = { light: "299792458", sound: "343" }
export type Medium = keyof typeof presets | "custom"
export const formula = {
  wavelength: "λ = v / f",
  frequency: "f = v / λ",
  speed: "v = f × λ",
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

export function calculate(
  target: Field,
  values: Values,
  selected: Values,
  lang: string
) {
  const invalid: Field[] = []
  const known: Partial<Record<Field, Decimal>> = {}
  for (const field of fields) {
    if (field === target || !values[field].trim()) continue
    const value = read(values[field], lang)
    if (!value || value.lte(0)) invalid.push(field)
    else known[field] = value.mul(units[field][selected[field]]!)
  }
  if (Object.keys(known).length !== 2) return { invalid }
  const { speed, frequency, wavelength } = known
  const si =
    target === "speed"
      ? frequency!.mul(wavelength!)
      : speed!.div((frequency ?? wavelength)!)
  const period = new D(1).div(frequency ?? si)
  const prefixes = ["s", "ms", "µs", "ns", "ps", "fs"]
  const index = Math.max(
    0,
    Math.min(prefixes.length - 1, Math.ceil(-period.e / 3))
  )
  function format(amount: Decimal) {
    const rounded = amount.toSignificantDigits(10)
    return rounded.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 10,
      notation: rounded.e < -5 || rounded.e >= 12 ? "scientific" : "standard",
    })
  }
  return {
    invalid,
    result: format(si.div(units[target][selected[target]]!)),
    period: format(period.mul(1000 ** index)) + " " + prefixes[index],
  }
}
