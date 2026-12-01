import { describe, expect, it } from "vitest"

import { calculateSolution, type Mode, type Values } from "./solution"

const example: Values = {
  target: "0.1",
  stock: "1",
  volume: "250",
  molarMass: "58.44",
  concentrationUnit: "mol/L",
  volumeUnit: "mL",
}

describe("solution calculator", () => {
  it("calculates the solute mass for molar concentration and localized decimals", () => {
    const result = calculateSolution(
      "prepare",
      { ...example, target: "0,1", molarMass: "58,44" },
      "de"
    )
    expect(result).toEqual({ status: "ready", value: 1.461, finalVolume: 250 })
  })

  it("handles milli and micro concentration and volume units", () => {
    const result = calculateSolution(
      "prepare",
      {
        ...example,
        target: "100",
        concentrationUnit: "mmol/L",
        volume: "250000",
        volumeUnit: "µL",
      },
      "en"
    )
    expect(result).toMatchObject({ status: "ready" })
    if (result.status !== "ready")
      throw new Error("Expected a prepared solution")
    expect(result.value).toBeCloseTo(1.461, 10)
  })

  it.each([
    ["g/L", "8", 2],
    ["mg/L", "8000", 2],
    ["mg/mL", "8", 2],
  ] as const)(
    "prepares %s without molar mass",
    (concentrationUnit, target, value) => {
      expect(
        calculateSolution(
          "prepare",
          { ...example, concentrationUnit, target, molarMass: "" },
          "en"
        )
      ).toEqual({ status: "ready", value, finalVolume: 250 })
    }
  )

  it("converts to liters before multiplication", () => {
    const result = calculateSolution(
      "prepare",
      { ...example, concentrationUnit: "g/L", target: "1e308", volume: "2" },
      "en"
    )
    expect(result).toMatchObject({ status: "ready", value: 2e305 })
  })

  it("returns the stock and final volumes in the selected unit", () => {
    expect(
      calculateSolution(
        "dilute",
        { ...example, volume: "100", concentrationUnit: "g/L" },
        "en"
      )
    ).toEqual({ status: "ready", value: 10, finalVolume: 100 })
  })

  it.each([
    ["dilute", { target: "0", stock: "1" }, 0],
    ["dilute", { target: "1", stock: "1" }, 250],
    ["prepare", { target: "0" }, 0],
  ] as const)("accepts a valid boundary in %s", (mode, changes, value) => {
    expect(calculateSolution(mode, { ...example, ...changes }, "en")).toEqual({
      status: "ready",
      value,
      finalVolume: 250,
    })
  })

  it.each<[Mode, Partial<Values>, string]>([
    ["prepare", { target: "" }, "empty"],
    ["prepare", { volume: "" }, "empty"],
    ["prepare", { molarMass: "" }, "empty"],
    ["prepare", { target: "x" }, "invalid"],
    ["prepare", { volume: "x" }, "invalid"],
    ["prepare", { molarMass: "x" }, "invalid"],
    ["prepare", { target: "-1" }, "invalid"],
    ["prepare", { volume: "0" }, "invalid"],
    ["prepare", { molarMass: "0" }, "invalid"],
    ["dilute", { stock: "0" }, "invalid"],
    ["dilute", { target: "2" }, "tooConcentrated"],
    ["prepare", { target: "1e308" }, "invalid"],
    ["prepare", { target: "5e-324", concentrationUnit: "µmol/L" }, "invalid"],
  ])("identifies %s with %o as %s", (mode, changes, status) => {
    expect(calculateSolution(mode, { ...example, ...changes }, "en")).toEqual({
      status,
    })
  })
})
