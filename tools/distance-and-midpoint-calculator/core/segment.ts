import {
  addFractions,
  subtractFractions,
  multiplyFractions,
  fraction,
  formatFraction,
  parseFraction,
  type Fraction,
} from "@workspace/fraction-math"

export function coordinate(text: string, lang: string) {
  if (text.length > 40) return "invalid"
  const parsed = parseFraction(text, lang)
  if (parsed.kind === "empty") return null
  return parsed.kind === "valid" ? parsed.value : "invalid"
}

function squareRoot(n: bigint) {
  let low = 0n,
    high = n
  while (low <= high) {
    const mid = (low + high) / 2n
    const square = mid * mid
    if (square === n) return mid
    if (square < n) low = mid + 1n
    else high = mid - 1n
  }
  return undefined
}

function tuple(values: Fraction[]) {
  return "(" + values.map(formatFraction).join(", ") + ")"
}

export function solve(values: ReturnType<typeof coordinate>[], lang: string) {
  if (
    !values.every((value): value is Fraction => !!value && value !== "invalid")
  )
    return null
  const half = values.length / 2
  const a = values.slice(0, half)
  const delta = a.map((v, i) => subtractFractions(values[half + i]!, v))
  const midpoint = a.map((v, i) =>
    multiplyFractions(addFractions(v, values[half + i]!), fraction(1n, 2n))
  )
  const sum = delta.map((v) => multiplyFractions(v, v)).reduce(addFractions)
  const top = squareRoot(sum.numerator)
  const bottom = squareRoot(sum.denominator)
  const squared = formatFraction(sum)
  // Convert differences only after exact subtraction, even for very large offsets.
  const offsets = delta.map((v) => Number(v.numerator) / Number(v.denominator))
  const length = Math.hypot(...offsets)
  const distance =
    top !== undefined && bottom !== undefined
      ? formatFraction(fraction(top, bottom))
      : "√" +
        (sum.denominator === 1n ? squared : "(" + squared + ")") +
        " ≈ " +
        length.toLocaleString(lang, {
          maximumSignificantDigits: 10,
          notation: length < 1e-6 || length >= 1e12 ? "scientific" : "standard",
        })
  return {
    midpoint: tuple(midpoint),
    delta: tuple(delta),
    squared,
    distance,
    offsets,
  }
}
