import { readCell } from "@workspace/localized-number/cells"
import Decimal from "decimal.js"

// Sum and multiply up to 24-character decimals without rounding the classification.
const D = Decimal.clone({ precision: 100 })
export const empty = { p1: "", q1: "", p2: "", q2: "" }
export type Inputs = typeof empty
export function calculate(input: Inputs, lang: string) {
  const errors: Partial<
    Record<keyof Inputs, "invalid" | "positive" | "negative">
  > = {}
  function read(key: keyof Inputs) {
    const raw = input[key].trim()
    if (!raw) return
    const value = raw.length <= 24 && readCell(raw, lang)
    if (!value) {
      errors[key] = "invalid"
      return
    }
    const n = new D(value)
    if (key === "p1" || key === "p2") {
      if (n.lte(0)) errors[key] = "positive"
    } else if (n.lt(0)) errors[key] = "negative"
    return n
  }
  const p1 = read("p1"),
    q1 = read("q1"),
    p2 = read("p2"),
    q2 = read("q2")
  if (!p1 || !p2 || !q1 || !q2 || Object.keys(errors).length) return { errors }
  const dp = p2.minus(p1),
    dq = q2.minus(q1)
  if (dp.isZero()) return { errors, issue: "equal" as const }
  const prices = p1.plus(p2),
    quantities = q1.plus(q2)
  if (quantities.isZero()) return { errors, issue: "zero" as const }
  const numerator = dq.times(prices)
  const denominator = dp.times(quantities)
  const magnitude = numerator.abs().cmp(denominator.abs())
  const classification: "unit" | "elastic" | "inelastic" =
    magnitude === 0 ? "unit" : magnitude > 0 ? "elastic" : "inelastic"
  const r1 = p1.times(q1),
    r2 = p2.times(q2)
  return {
    errors,
    classification,
    result: {
      elasticity: numerator.div(denominator),
      price: dp.times(2).div(prices),
      quantity: dq.times(2).div(quantities),
      r1,
      r2,
      difference: r2.minus(r1),
    },
  } as const
}
