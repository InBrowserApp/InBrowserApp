import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const toRadians = D.acos(-1).div(180)
export const fields = ["torque", "force", "distance"] as const
export type Field = (typeof fields)[number]
export type Units = Record<Field, string>
export type Values = Units & { angle: string }
const pound = new D("4.4482216152605")
export const units: Record<Field, Record<string, Decimal.Value>> = {
  torque: {
    N·m: 1,
    N·cm: 0.01,
    N·mm: 0.001,
    kN·m: 1000,
    lbf·ft: pound.mul(0.3048),
    lbf·in: pound.mul(0.0254),
    kgf·m: 9.80665,
    kgf·cm: 0.0980665,
  },
  force: { N: 1, kN: 1000, lbf: pound, kgf: 9.80665 },
  distance: { m: 1, cm: 0.01, mm: 0.001, ft: 0.3048, in: 0.0254 },
}
export const formula = {
  torque: "τ = r F sin θ",
  force: "F = τ / (r sin θ)",
  distance: "r = τ / (F sin θ)",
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
  input: Values,
  selected: Units,
  lang: string
) {
  const invalid: (keyof Values)[] = []
  const known: Partial<Record<keyof Values, Decimal>> = {}
  const factor = (k: Field) => units[k][selected[k]]!
  for (const k of [...fields, "angle"] as const) {
    if (k === target || !input[k].trim()) continue
    const n = read(input[k], lang)
    if (!n || n.lt(0) || (k === "angle" && n.gt(180))) invalid.push(k)
    else known[k] = k === "angle" ? n : n.mul(factor(k))
  }
  if (invalid.length) return { invalid, error: "invalid" } as const
  if (Object.keys(known).length !== 3) return { invalid }
  const angle = known.angle!
  // Reflect obtuse angles so that a parallel pull gives exactly zero.
  const sine = D.min(angle, new D(180).minus(angle)).mul(toRadians).sin()
  let value: Decimal
  if (target === "torque") {
    value = known.distance!.mul(known.force!).mul(sine)
  } else {
    const other = target === "force" ? "distance" : "force"
    if (sine.isZero()) invalid.push("angle")
    if (known[other]!.isZero()) invalid.push(other)
    if (invalid.length)
      return {
        invalid,
        error: known.torque!.isZero() ? "indeterminate" : "impossible",
      } as const
    value = known.torque!.div(known[other]!.mul(sine))
  }
  known[target] = value
  return {
    invalid,
    result: format(value.div(factor(target)), lang),
    angle:
      known.distance!.isZero() || known.force!.isZero()
        ? null
        : angle.toNumber(),
    arm:
      format(known.distance!.mul(sine).div(factor("distance")), lang) +
      " " +
      selected.distance,
  }
}
