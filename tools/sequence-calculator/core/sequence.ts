import {
  addFractions as add,
  subtractFractions as sub,
  multiplyFractions as mul,
  divideFractions as div,
  fraction,
  formatFraction as fmt,
  parseFraction,
  reduceFraction,
  type Fraction,
} from "@workspace/fraction-math"

export function parse(text: string, lang: string) {
  if (text.length > 20) return "invalid"
  const result = parseFraction(text, lang)
  if (result.kind === "empty") return null
  return result.kind === "valid" ? reduceFraction(result.value) : "invalid"
}
export function count(text: string, lang: string) {
  if (!text.trim()) return null
  const value = parse(text, lang)
  if (
    !value ||
    value === "invalid" ||
    !/^\p{Nd}+$/u.test(text.trim()) ||
    value.numerator < 1n ||
    value.numerator > 1000n
  )
    return "invalid"
  return Number(value.numerator)
}

const integer = (n: number) => fraction(BigInt(n), 1n)
const factor = (x: Fraction) =>
  x.numerator < 0n || x.denominator !== 1n ? `(${fmt(x)})` : fmt(x)

export function calculate(
  first: Fraction,
  step: Fraction,
  n: number,
  geometric: boolean
) {
  const a = fmt(first),
    k = factor(step)
  let term = first,
    sum = first
  let termFormula = `a₁ = ${a}`,
    sumFormula = `S₁ = ${a}`
  if (n > 1) {
    if (!geometric) {
      term = add(first, mul(integer(n - 1), step))
      sum = mul(fraction(BigInt(n), 2n), add(first, term))
      termFormula = `${a} + ${n - 1} × ${k}`
      sumFormula = `${n} × (${a} + ${factor(term)}) / 2`
    } else if (step.numerator === step.denominator || first.numerator === 0n) {
      sum = mul(first, integer(n))
      termFormula = `a₁ = ${a}`
      sumFormula = `${n} × ${factor(first)}`
    } else {
      const power = BigInt(n - 1)
      // Limit the intermediate power before reducing large fractions on each edit.
      const p = fraction(step.numerator ** power, step.denominator ** power)
      if (fmt(p).length > 1200) return null
      term = mul(first, p)
      const one = integer(1)
      sum = div(sub(first, mul(term, step)), sub(one, step))
      termFormula = `${a} × ${k}^${n - 1}`
      sumFormula = `${a} × (1 − ${k}^${n}) / (1 − ${k})`
    }
  }
  const terms = [a]
  let current = first
  for (let i = 1; i < Math.min(12, n); i++) {
    current = geometric ? mul(current, step) : add(current, step)
    terms.push(fmt(current))
  }
  return {
    term: fmt(term),
    sum: fmt(sum),
    termFormula,
    sumFormula,
    preview: terms.join(", ") + (n > 12 ? ", …" : ""),
  }
}
