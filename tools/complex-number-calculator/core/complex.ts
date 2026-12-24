import {
  addFractions as add,
  subtractFractions as sub,
  multiplyFractions as mul,
  divideFractions as div,
  abs,
  reduceFraction,
  formatFraction,
  parseFraction,
  type Fraction,
} from "@workspace/fraction-math"

export const operations = {
  single: "z₁",
  add: "z₁ + z₂",
  subtract: "z₁ − z₂",
  multiply: "z₁ × z₂",
  divide: "z₁ ÷ z₂",
} as const
export type Operation = keyof typeof operations
export function part(text: string, lang: string) {
  if (text.length > 20) return "invalid"
  const p = parseFraction(text, lang)
  if (p.kind === "empty") return null
  return p.kind === "valid" ? reduceFraction(p.value) : "invalid"
}
function rectangular(x: Fraction, y: Fraction, conjugate = false) {
  if (!y.numerator) return formatFraction(x)
  const negative = y.numerator < 0n !== conjugate
  const value = abs(y.numerator)
  const coefficient =
    value === y.denominator
      ? ""
      : y.denominator === 1n
        ? String(value)
        : "(" + formatFraction({ ...y, numerator: value }) + ")"
  const prefix = x.numerator
    ? formatFraction(x) + (negative ? " − " : " + ")
    : negative
      ? "−"
      : ""
  return prefix + coefficient + "i"
}

export function calculate(
  parts: ReturnType<typeof part>[],
  op: Operation,
  lang: string
) {
  if (!parts.every((v): v is Fraction => !!v && v !== "invalid")) return null
  const [a, b, c, d] = parts
  if (!a || !b) return null
  let x = a,
    y = b
  if (op !== "single") {
    if (!c || !d) return null
    if (op === "add" || op === "subtract") {
      const combine = op === "add" ? add : sub
      x = combine(a, c)
      y = combine(b, d)
    } else if (op === "multiply") {
      x = sub(mul(a, c), mul(b, d))
      y = add(mul(a, d), mul(b, c))
    } else {
      const norm = add(mul(c, c), mul(d, d))
      if (!norm.numerator) return "zero"
      x = div(add(mul(a, c), mul(b, d)), norm)
      y = div(sub(mul(b, c), mul(a, d)), norm)
    }
  }
  const real = Number(x.numerator) / Number(x.denominator)
  const imaginary = Number(y.numerator) / Number(y.denominator)
  const radius = Math.hypot(real, imaginary)
  const radians = Math.atan2(imaginary, real)
  function approx(v: number) {
    const size = Math.abs(v)
    return v.toLocaleString(lang, {
      maximumSignificantDigits: 10,
      useGrouping: false,
      notation:
        size > 0 && (size < 1e-6 || size >= 1e12) ? "scientific" : "standard",
    })
  }
  const magnitude = approx(radius)
  const degrees = approx((radians * 180) / Math.PI) + "°"
  return {
    real,
    imaginary,
    answer: rectangular(x, y),
    conjugate: rectangular(x, y, true),
    magnitude,
    angle: radius ? degrees + " · " + approx(radians) + " rad" : null,
    polar: radius ? magnitude + " ∠ " + degrees : null,
  }
}
