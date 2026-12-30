import { expect, it } from "vitest"
import { calculate, empty } from "./elasticity"

const sample = { p1: "10", q1: "100", p2: "12", q2: "80" }
it("computes signed arc elasticity and revenue in both directions", () => {
  const forward = calculate(sample, "en")
  const reverse = calculate({ p1: "12", q1: "80", p2: "10", q2: "100" }, "en")
  expect(forward.classification).toBe("elastic")
  const result = forward.result!
  expect(result.elasticity.toNumber()).toBeCloseTo(-11 / 9, 14)
  expect(result.elasticity.eq(reverse.result!.elasticity)).toBe(true)
  expect(result.price.toNumber()).toBeCloseTo(2 / 11)
  expect(result.quantity.toNumber()).toBeCloseTo(-2 / 9)
  expect(result.r1.toString()).toBe("1000")
  expect(result.r2.toString()).toBe("960")
  expect(result.difference.toString()).toBe("-40")
  expect(reverse.result!.difference.toString()).toBe("40")
})
it("distinguishes exact unit elasticity from close ratios without rounding", () => {
  for (const [q2, classification] of [
    ["10", "unit"],
    ["9.9999999999999999999999", "elastic"],
    ["10.000000000000000000001", "inelastic"],
  ] as const) {
    const outcome = calculate({ ...sample, q1: "12", q2 }, "en")
    expect(outcome.classification).toBe(classification)
  }
})
it("accepts zero sales at one price, unchanged demand, and positive coefficients", () => {
  const calc = (q2: string) => calculate({ ...sample, q2 }, "en").result!
  expect(calc("0").quantity.toString()).toBe("-2")
  expect(calc("100").elasticity.isZero()).toBe(true)
  expect(calc("120").elasticity.eq(1)).toBe(true)
})
it("handles localized decimal and full-width inputs", () => {
  const r = calculate({ ...sample, p1: "１０，５", p2: "11,25" }, "de").result!
  expect(r.difference.toString()).toBe("-150")
})
it("keeps undefined and incomplete cases separate from input errors", () => {
  expect(calculate(empty, "en")).toEqual({ errors: {} })
  expect(calculate({ ...sample, p2: "10" }, "en").issue).toBe("equal")
  expect(calculate({ ...sample, q1: "0", q2: "0" }, "en").issue).toBe("zero")
  expect(
    calculate({ p1: "0", p2: "1e3", q1: "−1", q2: "0".repeat(25) }, "en").errors
  ).toEqual({ p1: "positive", p2: "invalid", q1: "negative", q2: "invalid" })
})
