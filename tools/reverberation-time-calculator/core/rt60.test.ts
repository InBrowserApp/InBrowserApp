import { expect, it } from "vitest"
import {
  absorptionCoefficients,
  convertDistance,
  decayTicks,
  dimensionsInMeters,
  estimateReverberation,
} from "./rt60"

it("uses area-weighted absorption and compares Sabine and Eyring", () => {
  const result = estimateReverberation([6, 4, 2.7], [0.15, 0.1, 0.2])
  expect(result.volume).toBeCloseTo(64.8, 10)
  expect(result.equivalentArea).toBeCloseTo(16.8, 10)
  expect(result.sabine).toBeCloseTo(0.621, 6)
  expect(result.eyring).toBeCloseTo(0.5683256596, 6)
  const doubled = estimateReverberation([12, 8, 5.4], [0.15, 0.1, 0.2])
  expect(doubled.sabine).toBeCloseTo(2 * result.sabine, 10)
  expect(doubled.eyring).toBeCloseTo(2 * result.eyring, 10)
})

it("represents zero absorption and Eyring's complete-absorption limit", () => {
  const none = estimateReverberation([6, 4, 2.7], [0, 0, 0])
  expect(none.sabine).toBe(Infinity)
  expect(none.eyring).toBe(Infinity)
  const complete = estimateReverberation([6, 4, 2.7], [1, 1, 1])
  expect(complete.equivalentArea).toBeCloseTo(102, 10)
  expect(complete.sabine).toBeCloseTo(0.10228, 5)
  expect(complete.eyring).toBe(0)

  const low = estimateReverberation([6, 4, 2.7], [1e-12, 1e-12, 1e-12])
  expect(low.eyring / low.sabine).toBeCloseTo(1, 10)
})

it("accepts local decimal separators and preserves physical units", () => {
  expect(dimensionsInMeters(["6", "4", "2,7"], "m", "fr")).toEqual([6, 4, 2.7])
  expect(dimensionsInMeters(["10", "10", "10"], "ft", "en")).toEqual([
    3.048, 3.048, 3.048,
  ])
  expect(dimensionsInMeters(["6", "0", "2.7"], "m", "en")).toBeUndefined()
  expect(dimensionsInMeters(["6", "", "2.7"], "m", "en")).toBeUndefined()
  expect(convertDistance(convertDistance(3, "ft"), "m")).toBeCloseTo(3, 10)
  expect(absorptionCoefficients(["٠٫١٥", "٠٫١", "٠٫٢"], "ar")).toEqual([
    0.15, 0.1, 0.2,
  ])
  expect(absorptionCoefficients(["0", "1", "0.25"], "en")).toEqual([0, 1, 0.25])
  expect(absorptionCoefficients(["0", "1.1", "0.25"], "en")).toBeUndefined()
  expect(absorptionCoefficients(["0", "-0.02", "0.25"], "en")).toBeUndefined()
})

it("keeps the full decay in view, including very short or infinite models", () => {
  const ticks = decayTicks(0.621)
  expect(ticks[0]).toBe(0)
  expect(ticks[4]).toBeCloseTo(0.8, 10)
  expect(decayTicks(Infinity)[4]).toBe(1)
  expect(decayTicks(0)[4]).toBeCloseTo(0.1, 10)
  expect(decayTicks(12.5)[4]).toBeGreaterThanOrEqual(12.5)
})
