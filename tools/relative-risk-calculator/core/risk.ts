// 97.5th percentile of the standard normal distribution.
const z = 1.959963984540054

function interval(ratio: number, variance: number) {
  const factor = Math.exp(z * Math.sqrt(variance))
  return [ratio / factor, ratio * factor] as const
}

export function compare(a: number, b: number, c: number, d: number) {
  const first = a + b
  const second = c + d
  if (!first || !second) return null

  // Count products are exact integers for tables up to 100 million observations.
  const ad = a * d
  const bc = b * c
  const rr = (a * second) / (c * first)
  const odds = ad / bc
  const sparse = Math.min(a, b, c, d)
  const intervals =
    sparse > 0
      ? {
          rr: interval(rr, b / (a * first) + d / (c * second)),
          odds: interval(odds, 1 / a + 1 / b + 1 / c + 1 / d),
        }
      : null
  return {
    rr,
    odds,
    intervals,
    small: sparse < 5,
    riskA: a / first,
    riskB: c / second,
    difference: (100 * (ad - bc)) / (first * second),
  }
}
