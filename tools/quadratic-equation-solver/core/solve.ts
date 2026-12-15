import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

// Two products of 16-character fixed-point inputs can span up to 62 places.
// Keep the sign of their difference exact, with guard digits for the roots.
const D = Decimal.clone({ precision: 80, toExpNeg: -100, toExpPos: 100 })

export function coefficient(input: string, lang: string) {
  const text = input.trim().replaceAll("−", "-")
  if (/^[+-]?$/.test(text)) return null
  if (text.length > 16 || /[eE]/.test(text)) return "invalid"
  const parsed = parseDecimalText(text, lang)
  return parsed.kind === "valid" ? new D(parsed.value) : "invalid"
}

export function solve(a: Decimal, b: Decimal, c: Decimal, lang: string) {
  const separator = new Intl.NumberFormat(lang)
    .formatToParts(1.5)
    .find((p) => p.type === "decimal")!.value
  const format = (n: Decimal) => n.toString().replace(".", separator)
  const delta = b.times(b).minus(a.times(c).times(4))
  const bottom = a.times(2)
  const center = b.neg().div(bottom)
  const term = (n: Decimal, variable: string) =>
    n.isZero()
      ? ""
      : (n.isNegative() ? " − " : " + ") +
        (variable && n.abs().eq(1) ? "" : format(n.abs())) +
        variable
  const equation =
    (term(a, "x²") + term(b, "x") + term(c, ""))
      .replace(/^ [+] /, "")
      .replace(/^ − /, "−") + " = 0"
  const round = (n: Decimal) => n.toSignificantDigits(12)
  function root(x: Decimal, imaginary?: Decimal) {
    const real = round(x)
    let approximate = !real.eq(x)
    let value = format(real)
    if (imaginary) {
      const part = round(imaginary)
      approximate ||= !part.eq(imaginary)
      const sign = part.isNegative() ? "-" : "+"
      value =
        (real.isZero() ? (sign === "-" ? "-" : "") : value + " " + sign + " ") +
        (part.abs().eq(1) ? "" : format(part.abs())) +
        "i"
    }
    return { value, approximate }
  }
  const formula = `(${format(b.neg())} ± √(${format(delta)})) / (${format(bottom)})`
  const steps = {
    equation,
    discriminant: `Δ = (${format(b)})² − 4 × (${format(a)}) × (${format(c)}) = ${format(delta)}`,
    formula: `x = ${formula}`,
  }
  if (delta.isZero())
    return { ...steps, kind: "double", roots: [root(center)] } as const
  if (delta.lt(0)) {
    const im = delta.abs().sqrt().div(bottom.abs())
    return {
      ...steps,
      kind: "complex",
      roots: [root(center, im), root(center, im.neg())],
    } as const
  }
  // Compute the larger magnitude numerator first to avoid subtracting near-equals.
  const sqrt = delta.sqrt()
  const q = b.plus(b.isNegative() ? sqrt.neg() : sqrt).div(-2)
  const roots = [root(q.div(a)), root(c.div(q))]
  // Keep distinct solutions distinguishable even when both round to the same value.
  if (roots[0]!.value === roots[1]!.value) {
    return {
      ...steps,
      kind: "real",
      roots: ["+", "−"].map((sign) => ({
        value: formula.replace("±", sign),
        approximate: false,
      })),
    } as const
  }
  return { ...steps, kind: "real", roots } as const
}
