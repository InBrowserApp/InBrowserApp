import { parseCounts } from "./counts"

function choose(n: number, k: number) {
  let value = 1n
  for (let i = 1; i <= Math.min(k, n - k); i++)
    value = (value * BigInt(n - i + 1)) / BigInt(i)
  return value
}

export function fisher(a: number, b: number, c: number, d: number) {
  const rowA = a + b
  const rowB = c + d
  const yes = a + c
  const low = Math.max(0, yes - rowB)
  const high = Math.min(rowA, yes)
  // With fixed margins every table has the same denominator. Compare
  // integer weights so all tables tied with the observed one are included.
  const weightAt = (x: number) => choose(rowA, x) * choose(rowB, yes - x)
  const observed = weightAt(a)
  let weight = weightAt(low)
  let two = 0n
  let less = 0n
  let greater = 0n
  for (let x = low; x <= high; x++) {
    if (weight <= observed) two += weight
    if (x <= a) less += weight
    if (x >= a) greater += weight
    // Ratio of successive hypergeometric weights.
    weight =
      (weight * BigInt((rowA - x) * (yes - x))) /
      BigInt((x + 1) * (rowB - yes + x + 1))
  }
  return {
    two,
    less,
    greater,
    // Both inclusive tails contain the observed table.
    sum: less + greater - observed,
    odds: (a * d) / (b * c),
    total: rowA + rowB,
  }
}

export function analyze(cells: string[]) {
  const { counts, error, invalid } = parseCounts(cells)
  if (!counts) return { error, invalid }
  const [a, b, c, d] = counts
  if (Math.min(a + b, c + d, a + c, b + d) === 0)
    return { error: "margin" } as const
  return { result: fisher(a, b, c, d) }
}
