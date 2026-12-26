import { parseDecimalText } from "@workspace/localized-number"
export const fields = ["a", "b", "c"] as const
export type Field = (typeof fields)[number]
export type Mode = "astable" | "monostable"
type Values = Record<Field, string>
const resistance: Record<string, number> = { Ω: 1, kΩ: 1e3, MΩ: 1e6 }
const capacitance: Record<string, number> = {
  pF: 1e-12,
  nF: 1e-9,
  µF: 1e-6,
  mF: 1e-3,
  F: 1,
}
export const units = { a: resistance, b: resistance, c: capacitance }
export const example = { a: "10", b: "47", c: "10" }
export const defaults = { a: "kΩ", b: "kΩ", c: "µF" }

export function calculate(
  values: Values,
  scales: Values,
  mode: Mode,
  lang: string
) {
  const errors: Partial<Record<Field, "positive" | "range">> = {}
  function read(k: Field) {
    const text = values[k].replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(
      text,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind === "empty") return
    const n = parsed.kind === "valid" ? Number(parsed.value) : 0
    const value = n * units[k][scales[k]]!
    if (n <= 0) errors[k] = "positive"
    // Leave ample headroom for products and their reciprocals.
    else if (value < 1e-40 || value > 1e40) errors[k] = "range"
    else return value
    return undefined
  }
  const a = read("a"),
    c = read("c")
  const b = mode === "astable" ? read("b") : undefined
  if (!a || !c) return { errors }
  if (mode === "monostable")
    return { errors, result: { pulse: Math.log(3) * a * c } }
  if (!b) return { errors }
  const high = Math.LN2 * (a + b) * c,
    low = Math.LN2 * b * c
  const period = high + low
  return {
    errors,
    result: { high, low, period, frequency: 1 / period, duty: high / period },
  }
}
