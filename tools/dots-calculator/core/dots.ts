import { parseDecimalText } from "@workspace/localized-number"
export type Formula = "men" | "women"
export type Method = "total" | "lifts" | "target"
export type Unit = "kg" | "lb"
export const lifts = ["squat", "bench", "deadlift"] as const
export type Inputs = Record<
  "body" | "total" | "target" | (typeof lifts)[number],
  string
>

// Tim Konertz's DOTS coefficients and bounds as used by OpenPowerlifting.
// https://gitlab.com/openpowerlifting/opl-data/-/blob/main/crates/coefficients/src/dots.rs
const formulas = {
  men: [-0.000001093, 0.0007391293, -0.1918759221, 24.0900756, -307.75076],
  women: [-0.0000010706, 0.0005158568, -0.1126655495, 13.6175032, -57.96288],
}
export function calculate(
  input: Inputs,
  method: Method,
  formula: Formula,
  unit: Unit,
  lang: string
) {
  const invalid: Partial<Record<keyof Inputs, boolean>> = {}
  function read(key: keyof Inputs) {
    const text = input[key].trim()
    if (!text) return 0
    const parsed =
      text.length <= 20 && !/e/i.test(text)
        ? parseDecimalText(
            text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
            lang
          )
        : null
    if (parsed?.kind === "valid" && !/\.\d{3}/.test(parsed.value)) {
      const value = Number(parsed.value)
      if (value > 0 && value <= 10000) return value
    }
    invalid[key] = true
    return 0
  }
  const body = read("body")
  const parts = method === "lifts" ? lifts.map(read) : [read(method)]
  if (!body || parts.includes(0)) return { invalid }
  const scale = unit === "kg" ? 1 : 0.45359237
  const kg = body * scale
  const adjusted = Math.min(formula === "men" ? 210 : 150, Math.max(40, kg))
  const factor = 500 / formulas[formula].reduce((sum, c) => sum * adjusted + c)
  const amount = parts.reduce((sum, n) => sum + n)
  const total =
    method === "target"
      ? Math.ceil((amount / factor / scale) * 100) / 100
      : amount
  return {
    invalid,
    result: {
      body,
      factor,
      total,
      score: method === "target" ? amount : total * scale * factor,
      bound: adjusted === kg ? null : adjusted,
    },
  }
}
