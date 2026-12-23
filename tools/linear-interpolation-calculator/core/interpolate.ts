import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export type Point = { x: Decimal; y: Decimal }

export const maxNumberLength = 128

export function number(raw: string, lang: string) {
  const parsed = parseDecimalText(raw.replaceAll("−", "-"), lang)
  return parsed.kind === "valid" ? new Decimal(parsed.value) : null
}

export function table(raw: string, lang: string) {
  const limit = { kind: "limit" } as const
  if (raw.length > 1_000_000) return limit
  const points: Point[] = []
  const seen = new Set<string>()
  for (const [index, row] of raw.split(/\r\n?|\n/).entries()) {
    if (!row.trim()) continue
    if (points.length === 5000) return limit
    const cells = /[\t;；؛]/u.test(row)
      ? row.split(/[\t;；؛]/u, 3)
      : row.trim().split(/[^\S\u00a0\u202f]+/u, 3)
    if (cells.some((cell) => cell.trim().length > maxNumberLength)) return limit
    const x = number(cells[0]!, lang)
    const y = number(cells[1] ?? "", lang)
    if (cells.length !== 2 || !x || !y)
      return { kind: "invalidRow", line: index + 1 } as const
    if (seen.has(x.toString()))
      return { kind: "duplicate", line: index + 1 } as const
    seen.add(x.toString())
    points.push({ x, y })
  }
  if (points.length < 2) return { kind: "needPairs" } as const
  points.sort((a, b) => a.x.cmp(b.x))
  return { kind: "valid", points } as const
}

export function interpolate(points: Point[], x: Decimal) {
  const index = points.findIndex((p) => p.x.gte(x))
  const right = index < 0 ? points.length - 1 : Math.max(1, index)
  const a = points[right - 1]!,
    b = points[right]!
  const match = points[index]
  if (match?.x.eq(x))
    return { kind: "exact", a, b, x, y: match.y, value: match.y } as const

  // Keep both weighted products exact until the division, including near cancellation.
  const values = [a.x, b.x, x, a.y, b.y]
  const high = Math.max(...values.map((n) => n.e))
  const low = Math.min(...values.map((n) => n.e - n.precision() + 1))
  const D = Decimal.clone({ precision: 2 * (high - low + 1) + 32 })
  const left = new D(b.x).minus(x).times(a.y)
  const rightTerm = new D(x).minus(a.x).times(b.y)
  const y = left.plus(rightTerm).div(new D(b.x).minus(a.x))
  // Round only the displayed value, keeping close table readings distinct.
  const value = y.toSignificantDigits(Math.max(16, a.y.sd() + 6, b.y.sd() + 6))
  return {
    kind: index <= 0 ? "outside" : "estimate",
    a,
    b,
    x,
    y,
    value,
  } as const
}
