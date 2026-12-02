import { expect, it } from "vitest"

import { applyLimits, calculateOutput, feedbackFor } from "./amplifier"
import {
  formatNumber,
  formatResistance,
  readNumber,
  readResistance,
} from "./quantities"

it("relates resistor values, gain, and biased outputs in both resistor circuits", () => {
  const voltage = 1.4
  const reference = 1.2
  const input = 10e3
  const feedback = 90e3
  const nonInverting = feedbackFor("nonInverting", "gain", input, feedback)
  const inverting = feedbackFor("inverting", "gain", input, feedback)
  expect(nonInverting).toEqual({ gain: 10, feedback })
  expect(inverting).toEqual({ gain: -9, feedback })
  expect(calculateOutput(10, voltage, reference)).toBeCloseTo(3.2)
  expect(calculateOutput(-9, voltage, reference)).toBeCloseTo(-0.6)
  expect(feedbackFor("follower", "feedback", NaN, NaN)).toMatchObject({
    gain: 1,
  })
  expect(calculateOutput(1, voltage, reference)).toBe(voltage)
  expect(calculateOutput(0, voltage, reference)).toBe(reference)
})

it("inverts the resistor relationship for the signed gain, including direct feedback", () => {
  expect(feedbackFor("inverting", "feedback", 2e3, -3.5)).toEqual({
    gain: -3.5,
    feedback: 7e3,
  })
  expect(feedbackFor("nonInverting", "feedback", 2e3, 3.5)).toEqual({
    gain: 3.5,
    feedback: 5e3,
  })
  expect(feedbackFor("nonInverting", "feedback", 2e3, 1)).toEqual({
    gain: 1,
    feedback: 0,
  })
  expect(feedbackFor("inverting", "gain", 2e3, 0)).toMatchObject({
    feedback: 0,
  })
})

it("reports invalid resistor values, impossible target gains, and out-of-range calculations", () => {
  expect(feedbackFor("nonInverting", "gain", 0, 100)).toBe("invalidResistors")
  expect(feedbackFor("inverting", "gain", 100, -10)).toBe("invalidResistors")
  expect(feedbackFor("inverting", "gain", Infinity, 0)).toBe("calculationRange")
  expect(feedbackFor("nonInverting", "gain", 1e-308, 1e308)).toBe(
    "calculationRange"
  )
  expect(feedbackFor("inverting", "feedback", 1e3, 2)).toBe(
    "invalidInvertingGain"
  )
  expect(feedbackFor("nonInverting", "feedback", 1e3, 0.5)).toBe(
    "invalidNonInvertingGain"
  )
  expect(feedbackFor("inverting", "feedback", 1e308, -3)).toBe(
    "calculationRange"
  )
  expect(feedbackFor("inverting", "feedback", 1e-200, -1e-200)).toBe(
    "calculationRange"
  )
  expect(calculateOutput(-4, NaN, 1)).toBe("invalidVoltages")
  expect(calculateOutput(-4, 1e308, 0)).toBe("calculationRange")
  expect(Number(calculateOutput(-0.1, -1e308, 1e308)) / 1e308).toBeCloseTo(1.2)
  expect(calculateOutput(2, 0, 1e308)).toBe(-1e308)
})

it("uses both output limits and preserves signed values at the boundaries", () => {
  expect(applyLimits(6, 0.25, 4.5)).toEqual({ limit: "clipsHigh", output: 4.5 })
  expect(applyLimits(-6, -4.5, 4)).toEqual({ limit: "clipsLow", output: -4.5 })
  expect(applyLimits(-4.5, -4.5, 4)).toEqual({
    limit: "withinLimits",
    output: -4.5,
  })
  expect(applyLimits(0, 1, 1)).toBe("invalidLimits")
  expect(applyLimits(0, 1, NaN)).toBe("invalidVoltages")
})

it("reuses locale-aware decimal parsing and keeps resistance and voltage readable", () => {
  expect(readNumber("-0,2", "de")).toBe(-0.2)
  expect(readNumber("١٫٢", "ar")).toBe(1.2)
  expect(readNumber("-", "en")).toBeNaN()
  expect(readResistance({ raw: "0,09", unit: "MΩ" }, "de")).toBe(90e3)
  expect(formatResistance(90e3, "en")).toBe("90 kΩ")
  expect(formatResistance(10e6, "en")).toBe("10 MΩ")
  expect(formatResistance(0, "en")).toBe("0 Ω")
  expect(formatNumber(-1e-10, "en")).toBe("-1E-10")
  expect(formatNumber(1e30, "en")).toBe("1E30")
  expect(formatNumber(-0, "en")).toBe("0")
})
