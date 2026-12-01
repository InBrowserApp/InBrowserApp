import { describe, expect, it } from "vitest"

import { probability } from "./probability"
import type { Distribution, Event } from "./probability"

const normal: Distribution = { kind: "normal", mean: 0, deviation: 1 }
const binomial: Distribution = { kind: "binomial", trials: 10, success: 0.5 }
const poisson: Distribution = { kind: "poisson", rate: 3 }

describe("normal distribution", () => {
  it("uses the usual lower, upper, and interval probabilities", () => {
    expect(probability(normal, { kind: "atMost", lower: 0 })).toBeCloseTo(
      0.5,
      15
    )
    expect(
      probability(normal, { kind: "between", lower: -1, upper: 1 })
    ).toBeCloseTo(0.682689492137086, 14)
    expect(probability(normal, { kind: "exactly", lower: 0 })).toBe(0)
    expect(probability(normal, { kind: "between", lower: 1, upper: 1 })).toBe(0)
    expect(
      probability(normal, { kind: "between", lower: 2, upper: 3 })
    ).toBeCloseTo(0.02140023391655, 13)
  })

  it("retains extreme tails and tiny intervals", () => {
    expect(
      probability(normal, { kind: "atLeast", lower: 12 }) /
        1.776482112077679e-33
    ).toBeCloseTo(1, 12)
    const tiny = probability(normal, {
      kind: "between",
      lower: 0,
      upper: 1e-16,
    })
    expect(tiny / (1e-16 / Math.sqrt(2 * Math.PI))).toBeCloseTo(1, 12)
    const tail = probability(normal, {
      kind: "between",
      lower: 10.25,
      upper: 11,
    })
    expect(tail).toBeGreaterThan(0)
    expect(probability(normal, { kind: "atLeast", lower: 38 })).toBe(
      2.88542835e-316
    )
    expect(
      probability(normal, { kind: "between", lower: 0, upper: 1e-323 })
    ).toBe(Number.MIN_VALUE)
  })

  it("standardizes finite parameters when their difference would overflow", () => {
    const shifted = {
      kind: "normal",
      mean: -1e308,
      deviation: 1e308,
    } satisfies Distribution
    expect(probability(shifted, { kind: "atMost", lower: 1e308 })).toBeCloseTo(
      0.97724986805182,
      13
    )
  })

  it("handles a distance below the representable standardized range", () => {
    const wide = {
      kind: "normal",
      mean: 0,
      deviation: 1e308,
    } satisfies Distribution
    expect(
      probability(wide, { kind: "between", lower: 0, upper: Number.MIN_VALUE })
    ).toBe(0)
  })
})

describe("discrete distributions", () => {
  it("includes binomial endpoints in all three event forms", () => {
    expect(probability(binomial, { kind: "exactly", lower: 5 })).toBeCloseTo(
      0.24609375,
      14
    )
    expect(probability(binomial, { kind: "atMost", lower: 5 })).toBeCloseTo(
      0.623046875,
      14
    )
    expect(probability(binomial, { kind: "atLeast", lower: 5 })).toBeCloseTo(
      0.623046875,
      14
    )
    expect(
      probability(binomial, { kind: "between", lower: 4, upper: 6 })
    ).toBeCloseTo(0.65625, 14)
    expect(
      probability(binomial, { kind: "between", lower: 5, upper: 5 })
    ).toBeCloseTo(0.24609375, 14)
    expect(probability(binomial, { kind: "atMost", lower: -1 })).toBe(0)
    expect(probability(binomial, { kind: "atLeast", lower: 0 })).toBe(1)
    expect(probability(binomial, { kind: "atMost", lower: 12 })).toBe(1)
    expect(probability(binomial, { kind: "atLeast", lower: 12 })).toBe(0)
  })

  it("computes a tiny binomial survival probability directly", () => {
    const rare = {
      kind: "binomial",
      trials: 10,
      success: 1e-12,
    } satisfies Distribution
    const expected = -Math.expm1(10 * Math.log1p(-rare.success))
    expect(
      probability(rare, { kind: "atLeast", lower: 1 }) / expected
    ).toBeCloseTo(1, 11)
  })

  it("recovers a subnormal binomial mass through adjacent tails", () => {
    const rare = {
      kind: "binomial",
      trials: 10,
      success: 1e-310,
    } satisfies Distribution
    expect(
      probability(rare, { kind: "exactly", lower: 1 }) / 1e-309
    ).toBeCloseTo(1, 10)
    expect(
      probability(rare, { kind: "between", lower: 1, upper: 1 }) / 1e-309
    ).toBeCloseTo(1, 10)
  })

  it("uses Poisson masses and both inclusive tails", () => {
    const atMostTwo = Math.exp(-3) * (1 + 3 + 4.5)
    expect(probability(poisson, { kind: "atMost", lower: 2 })).toBeCloseTo(
      atMostTwo,
      14
    )
    expect(probability(poisson, { kind: "atLeast", lower: 3 })).toBeCloseTo(
      1 - atMostTwo,
      14
    )
    expect(probability(poisson, { kind: "exactly", lower: 2 })).toBeCloseTo(
      4.5 * Math.exp(-3),
      14
    )
    expect(
      probability(poisson, { kind: "between", lower: 4, upper: 5 })
    ).toBeCloseTo((81 / 24 + 243 / 120) * Math.exp(-3), 14)
    expect(probability(poisson, { kind: "atMost", lower: -1 })).toBe(0)
    expect(probability(poisson, { kind: "atLeast", lower: 0 })).toBe(1)
  })

  it.each([
    [{ kind: "binomial", trials: 0, success: 0.3 }, 0],
    [{ kind: "binomial", trials: 5, success: 0 }, 0],
    [{ kind: "binomial", trials: 5, success: 1 }, 5],
    [{ kind: "poisson", rate: 0 }, 0],
  ] satisfies Array<[Distribution, number]>)(
    "handles a distribution concentrated at one outcome",
    (distribution, point) => {
      const events: Array<[Event, number]> = [
        [{ kind: "exactly", lower: point }, 1],
        [{ kind: "exactly", lower: point + 1 }, 0],
        [{ kind: "atMost", lower: point - 1 }, 0],
        [{ kind: "atLeast", lower: point }, 1],
      ]
      for (const [event, expected] of events) {
        expect(probability(distribution, event)).toBe(expected)
      }
    }
  )
})
