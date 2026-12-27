import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const tau = D.acos(-1).times(2)
export type Component = "capacitance" | "inductance"
export type Field = "frequency" | "reactance" | Component
export type Values = Record<Field, string>
export const units: Record<Field, Record<string, number>> = {
  frequency: { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9 },
  capacitance: { pF: 1e-12, nF: 1e-9, µF: 1e-6, mF: 1e-3, F: 1 },
  inductance: { nH: 1e-9, µH: 1e-6, mH: 1e-3, H: 1 },
  reactance: { mΩ: 1e-3, Ω: 1, kΩ: 1e3, MΩ: 1e6 },
}
export const example: Values = {
  frequency: "1",
  capacitance: "100",
  inductance: "10",
  reactance: "100",
}
export const defaults: Values = {
  frequency: "kHz",
  capacitance: "nF",
  inductance: "mH",
  reactance: "Ω",
}

function format(value: Decimal, lang: string) {
  const rounded = value.toSignificantDigits(9)
  // The shared parser accepts ungrouped E notation in every locale.
  if (rounded.e < -5 || rounded.e >= 10)
    return rounded.toExponential().replace(/e\+?/, "E")
  return rounded.toNumber().toLocaleString(lang, {
    maximumSignificantDigits: 9,
    useGrouping: false,
  })
}

export function calculate(
  component: Component,
  target: Field,
  input: Values,
  selected: Values,
  lang: string
) {
  const capacitor = component === "capacitance"
  const fields: Field[] = ["reactance", "frequency", component]
  const known = fields.filter((k) => k !== target)
  const invalid: Field[] = []
  const factor = (k: Field) => units[k][selected[k]]!
  const group = new Intl.NumberFormat(lang)
    .formatToParts(100000)
    .find((p) => p.type === "group")!.value
  function read(k: Field) {
    const text = input[k]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(
      group.trim() ? text : text.replace(/[ \u00a0\u202f]/g, group),
      lang
    )
    if (parsed.kind === "empty") return
    if (
      parsed.kind === "valid" &&
      parsed.value.replace(/\D/g, "").length <= 15
    ) {
      const value = new D(parsed.value)
      if (value.gt(0)) return value.mul(factor(k))
    }
    invalid.push(k)
    return undefined
  }
  const [a, b] = known.map(read)
  if (!a || !b) return { fields, known, invalid }
  // Known fields are ordered X, f, C or L with the target omitted.
  const si = capacitor
    ? new D(1).div(tau.mul(a).mul(b))
    : target === "reactance"
      ? tau.mul(a).mul(b)
      : a.div(tau.mul(b))
  const formula = {
    reactance: capacitor ? "X = 1 / (2πfC)" : "X = 2πfL",
    frequency: capacitor ? "f = 1 / (2πCX)" : "f = X / (2πL)",
    capacitance: "C = 1 / (2πfX)",
    inductance: "L = X / (2πf)",
  }[target]
  const x = target === "reactance" ? si : a
  const impedance = "Z = " + (capacitor ? "−j" : "+j") + format(x, lang) + " Ω"
  const value = format(si.div(factor(target)), lang)
  return { fields, known, invalid, result: { value, formula, impedance } }
}
