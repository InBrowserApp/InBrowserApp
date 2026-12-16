import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const fields = ["a", "b", "c", "alpha", "beta"] as const
export type Field = (typeof fields)[number]
export type Input = Record<Field, string>

// Keep guard digits when a leg and the hypotenuse agree to many places.
const D = Decimal.clone({ precision: 40 })
const degree = D.acos(-1).div(180)

type Answer = {
  error?: "invalid" | "excess" | "angle" | "longest" | "needSide"
  field?: Field
  result?: Record<Field | "area" | "perimeter", Decimal>
}

export function calculate(input: Input, lang: string): Answer {
  const known: Partial<Record<Field, Decimal>> = {}
  for (const field of fields) {
    const text = input[field].trim()
    if (!text) continue
    if (text.length > 16 || /[eE]/.test(text))
      return { error: "invalid", field }
    const options = { allowGrouping: false }
    const local = parseDecimalText(text, lang, options)
    const parsed =
      local.kind === "valid" ? local : parseDecimalText(text, "en", options)
    if (parsed.kind !== "valid") return { error: "invalid", field }
    const n = new D(parsed.value)
    if (field === "alpha" || field === "beta") {
      if (n.lte(0) || n.gte(90)) return { error: "angle", field }
    } else if (n.lte(0)) return { error: "invalid", field }
    known[field] = n
  }
  const count = Object.keys(known).length
  if (count < 2) return {}
  if (count > 2) return { error: "excess" }
  const { a, b, c, alpha, beta } = known
  if (alpha && beta) return { error: "needSide" }
  if (alpha || beta) {
    const angle = alpha ?? new D(90).minus(beta!)
    const radians = angle.times(degree)
    const sin = radians.sin()
    const cos = radians.cos()
    const hypotenuse = c ?? (a ? a.div(sin) : b!.div(cos))
    return triangle(
      a ?? hypotenuse.times(sin),
      b ?? hypotenuse.times(cos),
      hypotenuse,
      angle,
      beta ?? new D(90).minus(angle)
    )
  }
  if (a && b) return triangle(a, b, D.hypot(a, b))
  const hypotenuse = c!
  const leg = a ?? b!
  if (hypotenuse.lte(leg)) return { error: "longest", field: "c" }
  const other = hypotenuse.minus(leg).times(hypotenuse.plus(leg)).sqrt()
  return triangle(a ?? other, b ?? other, hypotenuse)
}

function triangle(
  a: Decimal,
  b: Decimal,
  c: Decimal,
  alpha = a.div(b).atan().div(degree),
  beta = b.div(a).atan().div(degree)
) {
  return {
    result: {
      a,
      b,
      c,
      alpha,
      beta,
      area: a.times(b).div(2),
      perimeter: a.plus(b).plus(c),
    },
  }
}
