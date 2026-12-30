import Decimal from "decimal.js"
import { parsePowerField } from "@workspace/localized-number/power"

const D = Decimal.clone({ precision: 100 })
export const fields = ["energy", "capacitance", "voltage"] as const
export type Target = (typeof fields)[number]
export type Field = Target | "charge"
export type Draft = Record<Target, string>
export const units: Record<Field, Record<string, number>> = {
  capacitance: { pF: 1e-12, nF: 1e-9, µF: 1e-6, mF: 1e-3, F: 1 },
  voltage: { mV: 1e-3, V: 1, kV: 1000 },
  energy: { nJ: 1e-9, µJ: 1e-6, mJ: 1e-3, J: 1, kJ: 1000, Wh: 3600 },
  charge: { pC: 1e-12, nC: 1e-9, µC: 1e-6, mC: 1e-3, C: 1 },
}
export const defaults = {
  capacitance: "µF",
  voltage: "V",
  energy: "J",
  charge: "C",
}
export const formula = {
  energy: "E = ½CV²",
  capacitance: "C = 2E / V²",
  voltage: "V = √(2E / C)",
  charge: "Q = CV",
}
export function calculate(
  target: Target,
  draft: Draft,
  selected: Record<Field, string>,
  lang: string,
  editing?: Target
) {
  const known: Partial<Record<Target, Decimal>> = {}
  const errors: Partial<
    Record<Target, "invalid" | "positive" | "nonnegative" | "limit">
  > = {}
  const factor = (k: Field) => units[k][selected[k]]!
  for (const k of fields) {
    const raw = draft[k].trim()
    if (k === target || !raw) continue
    const parsed = parsePowerField(raw, lang, k === editing, 24)
    if (parsed.kind !== "valid") {
      if (parsed.kind !== "partial") errors[k] = parsed.kind
      continue
    }
    const value = new D(parsed.value).mul(factor(k))
    if (k === "capacitance" && !value.gt(0)) {
      if (k !== editing || !value.isZero()) errors[k] = "positive"
    } else if (value.lt(0)) errors[k] = "nonnegative"
    else known[k] = value.abs()
  }
  if (Object.keys(known).length !== 2) return { errors }
  const { energy, capacitance, voltage } = known
  if (target === "capacitance" && (voltage!.isZero() || energy!.isZero())) {
    return {
      errors,
      issue:
        voltage!.isZero() && energy!.isZero()
          ? ("indeterminate" as const)
          : ("impossible" as const),
    }
  }
  const c = capacitance ?? energy!.mul(2).div(voltage!.pow(2))
  const v = voltage ?? energy!.mul(2).div(c).sqrt()
  const q = c.mul(v)
  const result =
    target === "energy" ? q.mul(v).div(2) : target === "voltage" ? v : c
  return {
    errors,
    result: result.div(factor(target)),
    charge: q.div(factor("charge")),
  }
}
