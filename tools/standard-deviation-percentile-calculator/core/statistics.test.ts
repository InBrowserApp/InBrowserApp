import { describe, expect, it } from "vitest"

import {
  parseDataset,
  parsePercentile,
  percentile,
  summarize,
} from "./statistics"

function stats(dataset: string, lang = "en") {
  const parsed = parseDataset(dataset, lang)
  if (parsed.kind !== "valid") throw new Error("Bad test data")
  return summarize(parsed.values)
}

describe("dataset and percentile input", () => {
  it("accepts whitespace, commas, semicolons, signed numbers, and exponents", () => {
    const result = parseDataset("2, −4;5\n6\t8 1.5e2", "en")
    expect(result.kind === "valid" && result.values.map(String)).toEqual([
      "2",
      "-4",
      "5",
      "6",
      "8",
      "150",
    ])
  })

  it("uses decimal commas and Arabic decimal glyphs where appropriate", () => {
    const german = parseDataset("1,25; 2,75\n−3", "de")
    const arabic = parseDataset("١٫٥، ٢", "ar")
    expect(german.kind === "valid" && german.values.map(String)).toEqual([
      "1.25",
      "2.75",
      "-3",
    ])
    expect(arabic.kind === "valid" && arabic.values.map(String)).toEqual([
      "1.5",
      "2",
    ])
  })

  it("distinguishes no input from an invalid observation", () => {
    expect(parseDataset(" \n\t", "en")).toEqual({ kind: "empty" })
    expect(parseDataset(";,,;", "en")).toEqual({ kind: "empty" })
    expect(parseDataset("1 2 nope 3", "en")).toEqual({
      kind: "invalid",
      position: 3,
    })
  })

  it("accepts percentile endpoints and localized fractional percentiles", () => {
    for (const [source, lang, value] of [
      ["0", "en", "0"],
      ["100", "en", "100"],
      ["97,5", "de", "97.5"],
    ]) {
      const result = parsePercentile(source!, lang!)
      expect(result.kind === "valid" && result.value.toString()).toBe(value)
    }
  })

  it("classifies incomplete, malformed, and out-of-range percentiles", () => {
    expect(parsePercentile("", "en")).toEqual({ kind: "empty" })
    for (const source of ["NaN", "−1", "100.01"]) {
      expect(parsePercentile(source, "en")).toEqual({ kind: "invalid" })
    }
  })
})

describe("descriptive statistics", () => {
  it("calculates both standard-deviation conventions from the same observations", () => {
    const result = stats("2 4 6 8 10")
    expect(result.count).toBe(5)
    expect(result.mean.toString()).toBe("6")
    expect(result.median.toString()).toBe("6")
    expect(result.sampleVariance?.toString()).toBe("10")
    expect(result.populationVariance.toString()).toBe("8")
    expect(result.sampleVariance?.sqrt().toFixed(4)).toBe("3.1623")
    expect(result.populationVariance.sqrt().toFixed(4)).toBe("2.8284")
  })

  it("sorts a copy and interpolates within the complete range", () => {
    const result = stats("10 2 8 6 4")
    expect(percentile(result.ordered, 0).toString()).toBe("2")
    expect(percentile(result.ordered, 50).toString()).toBe("6")
    expect(percentile(result.ordered, 90).toString()).toBe("9.2")
    expect(percentile(result.ordered, 100).toString()).toBe("10")
    expect(stats("9 1 3 4").median.toString()).toBe("3.5")
  })

  it("still reports the percentiles and population spread with one observation", () => {
    const result = stats("7")
    expect(result.sampleVariance).toBeNull()
    expect(result.populationVariance.isZero()).toBe(true)
    expect(percentile(result.ordered, 99).toString()).toBe("7")
  })

  it("does not lose variation near a large common offset", () => {
    const result = stats("9007199254740992 9007199254740993")
    expect(result.mean.toString()).toBe("9007199254740992.5")
    expect(result.sampleVariance?.toString()).toBe("0.5")
    expect(result.populationVariance.toString()).toBe("0.25")
  })
})
