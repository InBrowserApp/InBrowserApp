import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 60 })
const poundForce = new D("4.4482216152605")
export const fields = ["force", "rate", "distance"] as const
export type Field = (typeof fields)[number]
export type Values = Record<Field, string>
export const defaults = { force: "N", rate: "N/mm", distance: "mm" }
export const units: Record<Field, Record<string, Decimal | number>> = {
  force: { N: 1, kN: 1000, lbf: poundForce, kgf: 9.80665 },
  rate: {
    "N/mm": 1000,
    "N/m": 1,
    "N/cm": 100,
    "kN/m": 1000,
    "lbf/in": poundForce.div(0.0254),
    "kgf/mm": 9806.65,
  },
  distance: { mm: 0.001, cm: 0.01, m: 1, in: 0.0254, ft: 0.3048 },
}
export const formula = {
  force: "F = kx",
  rate: "k = F / x",
  distance: "x = F / k",
}

export type Inputs = Record<Field, string | Decimal>
export function format(n: Decimal | string, lang: string) {
  if (typeof n === "string") return n
  const rounded = n.toSignificantDigits(10)
  const scientific = rounded.e < -5 || rounded.e >= 10
  const value = scientific ? rounded.div(new D(10).pow(rounded.e)) : rounded
  return (
    value.toNumber().toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 10,
    }) + (scientific ? "e" + rounded.e : "")
  )
}

function read(value: string, lang: string) {
  const raw = value.trim()

  const parsed =
    raw.length <= 20
      ? parseDecimalText(
          raw
            .replaceAll("−", "-")
            .replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
          lang,
          { allowGrouping: false }
        )
      : null
  return parsed?.kind === "valid" ? new D(parsed.value) : null
}
export function calculate(
  target: Field,
  input: Inputs,
  selected: Values,
  lang: string
) {
  const errors: Partial<Record<Field, "positive" | "nonnegative" | "zero">> = {}
  const known: Partial<Record<Field, Decimal>> = {}
  for (const key of fields) {
    if (key === target) continue
    const value = input[key]
    if (typeof value === "string" && !value.trim()) continue
    const n = typeof value === "string" ? read(value, lang) : value
    if (!n || n.lt(0) || (key === "rate" && n.isZero()))
      errors[key] = key === "rate" ? "positive" : "nonnegative"
    else if (target === "rate" && n.isZero()) errors[key] = "zero"
    else known[key] = n.abs().times(units[key][selected[key]]!)
  }
  if (Object.keys(known).length !== 2) return { errors }
  const force = known.force ?? known.rate!.times(known.distance!)
  const distance = known.distance ?? force.div(known.rate!)
  const value =
    target === "force"
      ? force
      : target === "distance"
        ? distance
        : force.div(distance)
  const exact = value.div(units[target][selected[target]]!)
  return {
    errors,
    exact,
    result: format(exact, lang),
    energy: format(force.times(distance).div(2), lang) + " J",
  }
}
