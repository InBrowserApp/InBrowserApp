import { describe, expect, it } from "vitest"

import {
  calculate,
  formatDecimal,
  formatFraction,
  formatMixed,
  parseFraction,
} from "./fractions"

function read(input: string, lang = "en") {
  const parsed = parseFraction(input, lang)
  if (parsed.kind !== "valid") throw new Error(`Could not parse ${input}`)
  return parsed.value
}

describe("fraction input", () => {
  it.each([
    ["3/4", "en", 3n, 4n],
    ["-1 1/2", "en", -3n, 2n],
    ["-0 1/2", "en", -1n, 2n],
    ["+2 1/3", "en", 7n, 3n],
    [" −3 ∕ -4 ", "en", 3n, 4n],
    ["５／８", "ja", 5n, 8n],
    ["١⁄٢", "ar", 1n, 2n],
    ["-0,125", "de", -125n, 1000n],
    ["0.125", "de", 125n, 1000n],
    ["؜-١٫٥", "ar", -15n, 10n],
    ["-.5", "en", -5n, 10n],
    ["9007199254740993", "en", 9007199254740993n, 1n],
  ] as const)(
    "reads %s in %s exactly",
    (source, lang, numerator, denominator) => {
      expect(read(source, lang)).toEqual({ numerator, denominator })
    }
  )

  it.each([
    [" ", "empty"],
    ["1/", "invalid"],
    ["/2", "invalid"],
    ["1/2/3", "invalid"],
    ["1 2 3/4", "invalid"],
    ["1.5/3", "invalid"],
    ["1/2.5", "invalid"],
    ["1.5 1/3", "invalid"],
    ["x 1/3", "invalid"],
    ["2 -1/3", "invalid"],
    ["2 1/-3", "invalid"],
    ["2 3/3", "invalid"],
    ["0,2", "invalid"],
    ["1,234", "invalid"],
    ["1e300", "invalid"],
    ["1/0", "zeroDenominator"],
  ])("classifies %s as %s", (input, kind) => {
    expect(parseFraction(input, "en")).toEqual({ kind })
  })
})

describe("fraction calculations", () => {
  it("adds mixed numbers with the least common denominator", () => {
    const { result, steps } = calculate(read("1 1/2"), "add", read("3/4"))
    expect(formatFraction(result)).toBe("9/4")
    expect(formatMixed(result)).toBe("2 1/4")
    expect(formatDecimal(result, "de")).toBe("2,25")
    expect(steps).toEqual([
      { label: "commonDenominator", equation: "6/4 + 3/4" },
      { label: "combine", equation: "(6 + 3)/4 = 9/4" },
    ])
  })

  it("subtracts with the same denominator, including a negative mixed result", () => {
    const { result, steps } = calculate(read("-3/4"), "subtract", read("4/4"))
    expect(formatFraction(result)).toBe("-7/4")
    expect(formatMixed(result)).toBe("-1 3/4")
    expect(steps.map(({ label }) => label)).toEqual(["combine"])
  })

  it("multiplies and explains reduction", () => {
    const { result, steps } = calculate(read("3/4"), "multiply", read("2/3"))
    expect(formatFraction(result)).toBe("1/2")
    expect(formatMixed(result)).toBeNull()
    expect(steps.at(-1)).toEqual({
      label: "reduce",
      equation: "(6 ÷ 6)/(12 ÷ 6) = 1/2",
    })
  })

  it("divides using the signed reciprocal", () => {
    const { result, steps } = calculate(read("3/4"), "divide", read("-1/2"))
    expect(formatFraction(result)).toBe("-3/2")
    expect(steps[0]).toEqual({ label: "reciprocal", equation: "3/4 × -2" })
  })

  it("simplifies integers, fractions and zero", () => {
    expect(formatFraction(calculate(read("12/18"), "simplify").result)).toBe(
      "2/3"
    )
    const zero = calculate(read("0/250"), "simplify").result
    expect(formatFraction(zero)).toBe("0")
    expect(formatMixed(read("4"))).toBeNull()
    expect(formatMixed(zero)).toBeNull()
    expect(formatDecimal(read("9007199254740993"), "en")).toBe(
      "9007199254740993"
    )
  })

  it("marks and rounds approximate decimals without floating point", () => {
    expect(formatDecimal(read("1/3"), "en")).toBe("≈ 0.333333333333")
    expect(formatDecimal(read("-2/3"), "en")).toBe("≈ -0.666666666667")
    expect(formatDecimal(read("-1/3000000000000"), "en")).toBe("≈ 0")
    expect(formatDecimal(read("3/2000000000000"), "en")).toBe(
      "≈ 0.000000000002"
    )
  })

  it("localizes decimals beyond the floating point magnitude range", () => {
    const digits = "9".repeat(310)
    expect(formatDecimal(read(digits), "en")).toBe(digits)
    expect(formatDecimal(read(`-${digits}.125`), "de")).toBe(`-${digits},125`)
  })
})
