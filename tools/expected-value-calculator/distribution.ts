import {
  addFractions,
  fraction,
  multiplyFractions,
  parseFraction,
  subtractFractions,
  type Fraction,
} from "@workspace/fraction-math"
import { Decimal } from "decimal.js"

const zero = fraction(0n, 1n)
const one = fraction(1n, 1n)
const percent = fraction(1n, 100n)
type Pair = { x: Fraction; p: Fraction }

export function calculate(input: string, lang: string) {
  const pairs: Pair[] = []
  let unknown: Pair | undefined
  let total = zero
  const lines = input.split(/\r\n?|\n/)
  for (const [i, raw] of lines.entries()) {
    if (!raw.trim()) continue
    const line = i + 1
    const row = raw
      .replace(/\p{Bidi_Control}/gu, "")
      .replace(/[％；，？]/g, (c) => c.normalize("NFKC"))
      .replaceAll("٪", "%")
    const cells = /[\t;؛]/
    const hasDelimiter = cells.test(row)
    const columns = hasDelimiter ? row.split(cells) : row.trim().split(/\s+/)
    // Accept a space before or after the percent sign, but not a third column.
    if (
      !hasDelimiter &&
      columns.length === 3 &&
      (columns[1] === "%" || columns[2] === "%")
    ) {
      columns[1] += columns.pop()!
    }
    const value = columns[0]!.trim(),
      chance = columns[1]?.trim() ?? ""
    if (columns.length !== 2 || !value || !chance)
      return { kind: "invalid", line } as const
    // Bound the work of exact fraction arithmetic for large pasted tables.
    if (pairs.length === 100 || value.length > 24 || chance.length > 24)
      return { kind: "limit" } as const
    const x = parseFraction(value, lang)
    if (x.kind !== "valid") return { kind: "invalid", line } as const
    const pair = { x: x.value, p: zero }
    if (chance === "?") {
      if (unknown) return { kind: "duplicate", line } as const
      unknown = pair
    } else {
      const number = chance.replace(/^%|%$/, "").trim()
      const prob = parseFraction(number, lang)
      if (prob.kind !== "valid") return { kind: "invalid", line } as const
      pair.p =
        number === chance ? prob.value : multiplyFractions(prob.value, percent)
      if (pair.p.numerator < 0n || pair.p.numerator > pair.p.denominator)
        return { kind: "range", line } as const
      total = addFractions(total, pair.p)
    }
    pairs.push(pair)
  }
  if (!pairs.length) return { kind: "empty" } as const
  const remaining = subtractFractions(one, total)
  if (remaining.numerator < 0n)
    return { kind: "over", gap: subtractFractions(total, one) } as const
  if (unknown) unknown.p = remaining
  else if (remaining.numerator > 0n)
    return { kind: "short", gap: remaining } as const

  // Exact moments avoid cancellation even for large, nearly equal outcomes.
  let mean = zero,
    second = zero
  const rows = pairs.map(({ x, p }) => {
    const product = multiplyFractions(x, p)
    mean = addFractions(mean, product)
    second = addFractions(second, multiplyFractions(x, product))
    return { x, p, product }
  })
  const variance = subtractFractions(second, multiplyFractions(mean, mean))
  return { kind: "valid", rows, mean, variance, missing: unknown?.p } as const
}

const D = Decimal.clone({ precision: 36 })
export function decimal(value: Fraction) {
  return new D(String(value.numerator)).div(String(value.denominator))
}
