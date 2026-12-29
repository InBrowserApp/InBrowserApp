import { expect, test } from "vitest"
import { blank, calculate, initial } from "./frequency"

test("finds the same spring constant from a timed period or its reciprocal frequency", () => {
  const measured = calculate(
    "stiffness",
    "period",
    { ...blank, mass: "2000", period: "628" },
    { ...initial, mass: "g", period: "ms" },
    "en"
  ).result!
  expect(measured.stiffness.toNumber()).toBeCloseTo(200.20293726093, 10)
  const fromFrequency = calculate(
    "stiffness",
    "frequency",
    { ...blank, mass: "2", frequency: measured.frequency },
    initial,
    "en"
  ).result!
  expect(fromFrequency.stiffness.toNumber()).toBe(measured.stiffness.toNumber())
})
