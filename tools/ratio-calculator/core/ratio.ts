import {
  divideFractions,
  formatFraction,
  multiplyFractions,
  parseFraction,
  reduceFraction,
  type Fraction,
} from "@workspace/fraction-math"

export function parseTerm(text: string, lang: string) {
  if (text.length > 80) return "invalid"
  const parsed = parseFraction(text, lang)
  if (parsed.kind === "empty") return null
  if (parsed.kind !== "valid" || parsed.value.numerator <= 0n) return "invalid"
  return reduceFraction(parsed.value)
}

function factor(value: Fraction) {
  const text = formatFraction(value)
  return value.denominator === 1n ? text : `(${text})`
}

function simplify(a: Fraction, b: Fraction) {
  const ratio = divideFractions(a, b)
  return `${ratio.numerator}:${ratio.denominator}`
}

export function calculate(terms: (Fraction | null | "invalid")[]) {
  if (!terms.every((term) => term !== "invalid")) return null
  const [a, b, c, d] = terms
  if (a && b && c && d) {
    const left = simplify(a, b)
    const right = simplify(c, d)
    const equal = left === right
    return {
      label: equal ? "equal" : "unequal",
      value: `${left} ${equal ? "=" : "≠"} ${right}`,
    } as const
  }
  // A × D = B × C. Divide the complete product by the known factor on the other side.
  function solve(letter: string, x: Fraction, y: Fraction, z: Fraction) {
    return {
      label: "missing",
      letter,
      value: formatFraction(divideFractions(multiplyFractions(x, y), z)),
      step: `${letter} = ${factor(x)} × ${factor(y)} ÷ ${factor(z)}`,
    } as const
  }
  if (b && c && d) return solve("A", b, c, d)
  if (a && c && d) return solve("B", a, d, c)
  if (a && b && d) return solve("C", a, d, b)
  if (a && b && c) return solve("D", b, c, a)
  if (a && b) return { label: "simplified", value: simplify(a, b) } as const
  if (c && d) return { label: "simplified", value: simplify(c, d) } as const
  return null
}
