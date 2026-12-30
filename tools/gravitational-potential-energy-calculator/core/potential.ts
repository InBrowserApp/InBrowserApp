import Decimal from "decimal.js"
import { parsePowerField } from "@workspace/localized-number/power"

const D = Decimal.clone({ precision: 90 })
export const fields = ["energy", "mass", "height"] as const
export type Target = (typeof fields)[number]
export type Field = Target | "gravity"
export const standardGravity = 9.80665
export type Draft = Record<Target, string> & { gravity?: string }
export type Values = Record<Field, string>
export const units: Record<Field, Record<string, number | string>> = {
  energy: { J: 1, kJ: 1000, MJ: 1e6, Wh: 3600, ft·lbf: "1.3558179483314004" },
  mass: { kg: 1, g: 0.001, t: 1000, lb: "0.45359237" },
  height: { m: 1, cm: 0.01, km: 1000, ft: "0.3048", in: "0.0254" },
  gravity: { "m/s²": 1, "ft/s²": "0.3048" },
}
export const defaults = {
  energy: "J",
  mass: "kg",
  height: "m",
  gravity: "m/s²",
}
export const formula = {
  energy: "ΔU = m g Δh",
  mass: "m = ΔU / (g Δh)",
  height: "Δh = ΔU / (m g)",
}

export function calculate(
  target: Target,
  values: Draft,
  selected: Values,
  lang: string,
  editing?: Field
) {
  const errors: Partial<Record<Field, "invalid" | "limit" | "positive">> = {}
  const known: Partial<Record<Field, Decimal>> = {}
  // The displayed value in ft/s² is rounded. Keep standard gravity exact in SI.
  if (values.gravity === undefined) known.gravity = new D(standardGravity)
  for (const key of [...fields, "gravity"] as const) {
    const raw = values[key]?.trim()
    if (key === target || !raw) continue
    const parsed = parsePowerField(raw, lang, key === editing, 24)
    if (parsed.kind !== "valid") {
      if (parsed.kind !== "partial") errors[key] = parsed.kind
      continue
    }
    const v = new D(parsed.value).mul(units[key][selected[key]]!)
    if ((key === "mass" || key === "gravity") && !v.gt(0)) {
      if (key !== editing || !v.isZero()) errors[key] = "positive"
    } else known[key] = v
  }
  const { energy, mass, height, gravity } = known
  if (!gravity || Object.keys(known).length !== 3) return { errors }
  if (target === "mass") {
    if (energy!.isZero() && height!.isZero())
      return { errors, issue: "indeterminate" as const }
    if (energy!.mul(height!).lte(0))
      return { errors, issue: "impossible" as const }
  }
  const si =
    target === "energy"
      ? mass!.mul(gravity).mul(height!)
      : energy!.div(gravity.mul(target === "height" ? mass! : height!))
  const result = si.div(units[target][selected[target]]!)
  return { errors, result: result.isZero() ? new D(0) : result }
}
