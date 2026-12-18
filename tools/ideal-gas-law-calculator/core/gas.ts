import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 80 })
export const R = "8.31446261815324"
export const fields = ["pressure", "volume", "amount", "temperature"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const symbols = {
  pressure: "P",
  volume: "V",
  amount: "n",
  temperature: "T",
}
export const siUnits = {
  pressure: "Pa",
  volume: "m³",
  amount: "mol",
  temperature: "K",
}
export const units: Record<Field, Record<string, Decimal.Value>> = {
  pressure: {
    Pa: 1,
    kPa: 1000,
    MPa: 1e6,
    bar: 100000,
    atm: 101325,
    Torr: new D(101325).div(760),
    psi: new D("4.4482216152605").div("0.00064516"),
  },
  volume: {
    "m³": 1,
    L: 0.001,
    mL: 0.000001,
    "cm³": 0.000001,
    "ft³": "0.028316846592",
  },
  amount: { mol: 1, mmol: 0.001, kmol: 1000 },
  temperature: { K: 1, "°C": 1, "°F": new D(5).div(9) },
}
export const formula = {
  pressure: "P = nRT / V",
  volume: "V = nRT / P",
  amount: "n = PV / (RT)",
  temperature: "T = PV / (nR)",
}
function read(raw: string, lang: string) {
  const text = raw.trim().replace(/^−/, "-")
  if (text.length > 20 || /e/i.test(text)) return null
  const options = { allowGrouping: false }
  const parsed = parseDecimalText(text, lang, options)
  if (parsed.kind === "valid") return new D(parsed.value)
  // Don't reinterpret an ambiguous localized thousands group as a decimal.
  if (
    /^[+-]?[1-9]\d{0,2}\.\d{3}$/.test(text) &&
    parseDecimalText(text, lang).kind === "valid"
  )
    return null
  const decimal = parseDecimalText(text, "en", options)
  return decimal.kind === "valid" ? new D(decimal.value) : null
}

function format(amount: Decimal, lang: string) {
  const rounded = amount.toSignificantDigits(10)
  return (rounded.toNumber() || 0).toLocaleString(lang, {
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
  const offset =
    selected.temperature === "°F"
      ? 459.67
      : selected.temperature === "°C"
        ? 273.15
        : 0
  const factor = (k: Field) => units[k][selected[k]]!
  let cold = false
  for (const k of fields) {
    if (k === target || !values[k].trim()) continue
    const value = read(values[k], lang)?.plus(k === "temperature" ? offset : 0)
    if (!value || value.lte(0)) {
      invalid.push(k)
      if (k === "temperature" && value) cold = true
    } else known[k] = value.mul(factor(k))
  }
  if (invalid.length)
    return {
      invalid,
      cold,
      error: cold && invalid.length === 1 ? "cold" : "invalid",
    } as const
  if (Object.keys(known).length !== 3) return { invalid }
  const { pressure: p, volume: v, amount: n, temperature: t } = known
  const value =
    target === "pressure"
      ? n!.mul(R).mul(t!).div(v!)
      : target === "volume"
        ? n!.mul(R).mul(t!).div(p!)
        : target === "amount"
          ? p!.mul(v!).div(t!.mul(R))
          : p!.mul(v!).div(n!.mul(R))
  known[target] = value
  const si = fields.map((k) => format(known[k]!, lang) + " " + siUnits[k])
  // Convert before division so a temperature of exactly 0 °F stays zero.
  // Drop guard digits from repeating pressure factors before subtracting the offset.
  const output =
    target === "temperature"
      ? p!
          .mul(v!)
          .mul(selected.temperature === "°F" ? 1.8 : 1)
          .div(n!.mul(R))
          .toSignificantDigits(70)
          .minus(offset)
      : value.div(factor(target))
  // A positive Kelvin temperature can round to the absolute-zero boundary in °C or °F.
  const bound =
    target === "temperature" && output.toSignificantDigits(10).eq(-offset)
  return { invalid, result: (bound ? "> " : "") + format(output, lang), si }
}
