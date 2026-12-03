import type { Complex, Network } from "./touchstone"

export function decibels([real, imaginary]: Complex) {
  return 20 * Math.log10(Math.hypot(real, imaginary))
}

export function frequencyScale(maximum: number) {
  if (maximum >= 1e9) return { unit: "GHz", scale: 1e9 }
  if (maximum >= 1e6) return { unit: "MHz", scale: 1e6 }
  if (maximum >= 1e3) return { unit: "kHz", scale: 1e3 }
  return { unit: "Hz", scale: 1 }
}

export function magnitudeScale(points: Network["points"], indices: number[]) {
  let minimum = Infinity
  let maximum = -Infinity
  for (const { values } of points) {
    for (const index of indices) {
      const db = decibels(values[index]!)
      if (!Number.isFinite(db)) continue
      minimum = Math.min(minimum, db)
      maximum = Math.max(maximum, db)
    }
  }
  if (!Number.isFinite(maximum)) return [-10, -8, -6, -4, -2, 0]
  const spread = Math.max(1, maximum - minimum)
  const factor = 10 ** Math.floor(Math.log10(spread / 4))
  const step =
    ([1, 2, 5].find((size) => size * factor >= spread / 4) ?? 10) * factor
  const start = Math.floor((minimum - step / 10) / step)
  const end = Math.ceil((maximum + step / 10) / step)
  return Array.from({ length: end - start + 1 }, (_, i) => (start + i) * step)
}
