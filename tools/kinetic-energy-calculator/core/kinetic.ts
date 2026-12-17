import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 56 })
export const fields = ["energy", "mass", "speed"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const units: Record<Field, Record<string, number | string>> = {
  energy: { J: 1, kJ: 1000, MJ: 1e6, mJ: 0.001, ft·lbf: "1.3558179483314004" },
  mass: {
    kg: 1,
    g: 0.001,
    mg: 1e-6,
    t: 1000,
    lb: 0.45359237,
    oz: 0.028349523125,
  },
  speed: { "m/s": 1, "km/h": 3.6, mph: 0.44704, "ft/s": 0.3048, "km/s": 1000 },
}
export const formula = {
  energy: "E = ½mv²",
  mass: "m = 2E / v²",
  speed: "v = √(2E / m)",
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
  const factor = (k: Field) => units[k][selected[k]]!
  for (const k of fields) {
    if (k === target || !values[k].trim()) continue
    const value = read(values[k], lang)
    if (!value || value.lt(0) || (k === "mass" && value.isZero()))
      invalid.push(k)
    else
      known[k] =
        selected[k] === "km/h" ? value.div(factor(k)) : value.mul(factor(k))
  }
  if (invalid.length) return { error: "invalid", invalid } as const
  const { mass, speed, energy } = known
  if (target === "mass" && (energy?.isZero() || speed?.isZero()))
    return {
      error: "positive",
      invalid: fields.filter((k) => known[k]?.isZero()),
    } as const
  if (Object.keys(known).length !== 2) return { invalid }
  const v = speed ?? energy!.mul(2).div(mass!).sqrt()
  if (v.gte(29979245.8)) {
    const affected: Field[] = speed ? ["speed"] : ["energy", "mass"]
    return { error: "limit", invalid: affected } as const
  }
  const m = mass ?? energy!.mul(2).div(v.pow(2))
  const si = { mass: m, speed: v, energy: energy ?? m.mul(v.pow(2)).div(2) }[
    target
  ]
  const amount =
    selected[target] === "km/h"
      ? si.mul(factor(target))
      : si.div(factor(target))
  return {
    invalid,
    result: format(amount.abs(), lang),
    momentum: format(m.mul(v).abs(), lang) + " kg·m/s",
  }
}
