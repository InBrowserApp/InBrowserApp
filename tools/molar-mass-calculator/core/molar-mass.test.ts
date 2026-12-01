import { describe, expect, it } from "vitest"
import { calculateMolarMass, convertAmount } from "./molar-mass"

describe("molar mass", () => {
  it("uses standard atomic weights and reports mass fractions", () => {
    const result = calculateMolarMass(" H₂O(l) ")
    expect(result).toMatchObject({ status: "ready", total: 18.015 })
    if (result.status !== "ready")
      throw new Error("Expected water to be supported")
    expect(result.elements).toEqual([
      { element: "H", atoms: 2n, massFraction: 2.016 / result.total },
      { element: "O", atoms: 1n, massFraction: 15.999 / result.total },
    ])
  })

  it.each([
    ["Ca(OH)2", 74.092],
    ["CuSO4 · 5H2O", 249.68],
    ["Zr", 91.222],
    ["Lu", 174.97],
    ["Gd", 157.25],
  ])("calculates %s", (formula, mass) => {
    const result = calculateMolarMass(formula)
    if (result.status !== "ready") throw new Error("Expected a result")
    expect(result.total).toBeCloseTo(mass, 2)
  })

  it("distinguishes empty, invalid, and unsupported formulas", () => {
    expect(calculateMolarMass(" ")).toEqual({ status: "empty" })
    expect(calculateMolarMass("H2O+")).toEqual({ status: "invalid" })
    expect(calculateMolarMass("H1" + "0".repeat(309))).toEqual({
      status: "invalid",
    })
    expect(calculateMolarMass("TcO2Pm")).toEqual({
      status: "unavailable",
      missing: ["Tc", "Pm"],
    })
  })
})

it("converts mass and amount in both directions and handles numeric limits", () => {
  expect(convertAmount(36.03, 18.015, "mass")).toBeCloseTo(2)
  expect(convertAmount(2, 18.015, "amount")).toBeCloseTo(36.03)
  expect(convertAmount(0, 18.015, "mass")).toBe(0)
  expect(convertAmount(Number.MIN_VALUE, 18.015, "mass")).toBeNull()
  expect(convertAmount(-1, 18.015, "mass")).toBeNull()
  expect(convertAmount(Number.MAX_VALUE, 18.015, "amount")).toBeNull()
})
