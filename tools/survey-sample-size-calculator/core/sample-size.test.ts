import { describe, expect, it } from "vitest"

import {
  estimateSampleSize,
  readPercentage,
  readPopulation,
} from "./sample-size"

const defaults = { confidence: 95, margin: 5, proportion: 50, population: null }

describe("survey settings", () => {
  it("reads localized percentages and enforces their open range", () => {
    expect(readPercentage("5,5", "de")).toBe(5.5)
    expect(readPercentage("٩٥٫٥", "ar")).toBe(95.5)
    expect(readPercentage("", "en")).toBeNull()
    expect(readPercentage("0", "en")).toBeNull()
    expect(readPercentage("100", "en")).toBeNull()
    expect(readPercentage("-1", "en")).toBeNull()
  })

  it("reads optional locale-aware whole populations only", () => {
    expect(readPopulation(" ", "en")).toBeNull()
    expect(readPopulation("+1.000", "de")).toBe(1000)
    expect(readPopulation("1\u202f000", "fr")).toBe(1000)
    expect(readPopulation("1.5", "en")).toBeUndefined()
    expect(readPopulation("0", "en")).toBeUndefined()
    expect(readPopulation("xyz", "en")).toBeUndefined()
    expect(readPopulation("9007199254740992", "en")).toBeUndefined()
  })
})

describe("sample size estimate", () => {
  it("rounds up the standard large- and finite-population examples", () => {
    expect(estimateSampleSize(defaults)).toEqual({ required: 385, large: 385 })
    expect(estimateSampleSize({ ...defaults, population: 1000 })).toEqual({
      required: 278,
      large: 385,
    })
    expect(estimateSampleSize({ ...defaults, population: 100 })).toEqual({
      required: 80,
      large: 385,
    })
    expect(estimateSampleSize({ ...defaults, population: 1 })).toEqual({
      required: 1,
      large: 385,
    })
  })

  it("responds to custom confidence levels and expected proportions", () => {
    expect(estimateSampleSize({ ...defaults, confidence: 90 })?.required).toBe(
      271
    )
    expect(estimateSampleSize({ ...defaults, confidence: 99 })?.required).toBe(
      664
    )
    expect(
      estimateSampleSize({
        ...defaults,
        confidence: 80,
        margin: 10,
        population: 300,
      })?.required
    ).toBe(37)
    expect(estimateSampleSize({ ...defaults, proportion: 10 })?.required).toBe(
      139
    )
    expect(estimateSampleSize({ ...defaults, proportion: 90 })?.required).toBe(
      139
    )
  })

  it("handles tiny margins with a population and keeps unbounded counts usable", () => {
    expect(estimateSampleSize({ ...defaults, margin: 1e-200 })).toBeNull()
    expect(
      estimateSampleSize({ ...defaults, margin: 1e-200, population: 1000 })
    ).toEqual({ required: 1000, large: null })
    expect(estimateSampleSize({ ...defaults, confidence: 1e-14 })).toEqual({
      required: 1,
      large: 1,
    })
  })

  it("keeps a tiny confidence level and margin in their original ratio", () => {
    expect(
      estimateSampleSize({
        ...defaults,
        confidence: 1e-14,
        margin: 1e-16,
        population: 10000,
      })
    ).toEqual({
      required: 2820,
      large: 3927,
    })
  })
})
