import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const toRadians = D.acos(-1).div(180)
const pound = new D("4.4482216152605")
export const fields = ["force", "distance", "angle", "time"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export type Units = Record<Exclude<Field, "angle"> | "work", string>
export const units: Record<keyof Units, Record<string, Decimal.Value>> = {
  force: { N: 1, kN: 1000, lbf: pound, kgf: 9.80665 },
  distance: { m: 1, cm: 0.01, mm: 0.001, km: 1000, ft: 0.3048, in: 0.0254 },
  time: { s: 1, min: 60, h: 3600 },
  work: { J: 1, kJ: 1000, Wh: 3600, ft·lbf: pound.mul(0.3048) },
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

export function calculate(input: Values, selected: Units, lang: string) {
  const invalid: Field[] = []
  const known: Partial<Record<Field, Decimal>> = {}
  for (const k of fields) {
    if (!input[k].trim()) continue
    const n = read(input[k], lang)
    if (
      !n ||
      n.lt(0) ||
      (k === "angle" && n.gt(180)) ||
      (k === "time" && n.isZero())
    )
      invalid.push(k)
    else known[k] = k === "angle" ? n : n.mul(units[k][selected[k]]!)
  }
  const { force, distance, angle, time } = known
  if (invalid.length || !force || !distance || !angle) return { invalid }
  // The complementary angle gives an exact zero for a perpendicular force.
  const component = force.mul(new D(90).minus(angle).mul(toRadians).sin())
  const work = component.mul(distance)
  return {
    invalid,
    result: {
      work: format(work.div(units.work[selected.work]!), lang),
      component: format(component, lang) + " N",
      power: time ? format(work.div(time), lang) + " W" : null,
      angle: force.isZero() || distance.isZero() ? null : angle.toNumber(),
    },
  }
}
