import {
  abs,
  addFractions,
  divideFractions,
  formatFraction,
  multiplyFractions,
  parseFraction,
  reduceFraction,
  subtractFractions,
  type Fraction,
} from "@workspace/fraction-math"

export function coordinate(text: string, lang: string) {
  if (text.length > 40) return "invalid"
  const parsed = parseFraction(text, lang)
  if (parsed.kind === "empty") return null
  return parsed.kind === "valid" ? reduceFraction(parsed.value) : "invalid"
}

function equation(m: Fraction, b: Fraction) {
  if (!m.numerator) return "y = " + formatFraction(b)
  const magnitude = { ...m, numerator: abs(m.numerator) }
  const coefficient =
    m.denominator !== 1n
      ? "(" + formatFraction(magnitude) + ")"
      : magnitude.numerator === 1n
        ? ""
        : formatFraction(magnitude)
  const intercept = b.numerator
    ? (b.numerator < 0n ? " - " : " + ") +
      formatFraction({ ...b, numerator: abs(b.numerator) })
    : ""
  return "y = " + (m.numerator < 0n ? "-" : "") + coefficient + "x" + intercept
}

function numeric(value: Fraction) {
  return Number(value.numerator) / Number(value.denominator)
}

export function solve(values: ReturnType<typeof coordinate>[]) {
  if (!values.every((value) => value !== "invalid")) return null
  const [x, y, u, v] = values
  if (!x || !y || !u || !v) return null
  const dx = subtractFractions(u, x)
  const dy = subtractFractions(v, y)
  if (!dx.numerator && !dy.numerator) return "same"
  const m = dx.numerator ? divideFractions(dy, dx) : null
  // Plot relative to the midpoint. Both the half-span and midpoint use half the pixel scale.
  const run = numeric(dx)
  const rise = numeric(dy)
  const halfScale = Math.min(112 / Math.abs(run), 68 / Math.abs(rise))
  return {
    slope: m ? formatFraction(m) : null,
    equation: m
      ? equation(m, subtractFractions(y, multiplyFractions(m, x)))
      : "x = " + formatFraction(x),
    rise: formatFraction(dy),
    run: formatFraction(dx),
    plot: {
      a: run * halfScale,
      b: -rise * halfScale,
      originX: -numeric(addFractions(x, u)) * halfScale,
      originY: numeric(addFractions(y, v)) * halfScale,
    },
  }
}
