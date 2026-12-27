import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 40 })
const tau = D.acos(-1).times(2)
export const fields = ["frequency", "inductance", "capacitance"] as const
export type Field = (typeof fields)[number]
export const tolerances = [0, 1, 2, 5, 10, 20] as const
export type Tolerance = (typeof tolerances)[number]
export const formulas = {
  frequency: "f = 1 / (2π√(LC))",
  inductance: "L = 1 / ((2πf)²C)",
  capacitance: "C = 1 / ((2πf)²L)",
}
export type Values = Record<Field, string>
export const units: Record<Field, Record<string, number>> = {
  frequency: { Hz: 1, kHz: 1e3, MHz: 1e6, GHz: 1e9 },
  capacitance: { pF: 1e-12, nF: 1e-9, µF: 1e-6, mF: 1e-3, F: 1 },
  inductance: { nH: 1e-9, µH: 1e-6, mH: 1e-3, H: 1 },
}
export const example: Values = {
  frequency: "5",
  inductance: "10",
  capacitance: "100",
}
export const defaults: Values = {
  frequency: "MHz",
  inductance: "µH",
  capacitance: "pF",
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
  target: Field,
  input: Values,
  selected: Values,
  lTolerance: Tolerance,
  cTolerance: Tolerance,
  lang: string
) {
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
  if (!a || !b) return { known, invalid }
  // Frequency is the first known input whenever solving for a component.
  const frequency =
    target === "frequency" ? new D(1).div(tau.mul(a.mul(b).sqrt())) : a
  const nominal =
    target === "frequency"
      ? frequency
      : new D(1).div(tau.mul(frequency).pow(2).mul(b))
  const value = format(nominal.div(factor(target)), lang)
  function endpoint(sign: 1 | -1) {
    const product = (100 + sign * lTolerance) * (100 + sign * cTolerance)
    const bound = frequency.mul(100).div(new D(product).sqrt())
    return format(bound.div(factor("frequency")), lang)
  }
  return {
    known,
    invalid,
    result: { value, minimum: endpoint(1), maximum: endpoint(-1) },
  }
}
