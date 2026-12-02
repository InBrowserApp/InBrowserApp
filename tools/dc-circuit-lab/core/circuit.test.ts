import { describe, expect, it } from "vitest"
import { readInputs as readLocalizedInputs } from "./circuit"
import type { ResistanceInput, Topology, Triple } from "./circuit"

const resistors: Triple<ResistanceInput> = [
  { value: "100", unit: "Ω" },
  { value: "0.2", unit: "kΩ" },
  { value: "0.0003", unit: "MΩ" },
]

function readInputs(
  topology: Topology,
  voltage: string,
  ingredients: Triple<ResistanceInput>
) {
  return readLocalizedInputs(topology, voltage, ingredients, "en")
}

function calculate(topology: Topology, voltage: string) {
  const result = readInputs(topology, voltage, resistors)
  if (result.kind !== "valid") throw new Error("Expected a valid network")
  return result.network
}

describe("DC resistor networks", () => {
  it("uses one current and the sum of resistances in series", () => {
    const result = calculate("series", "9")
    expect(result.resistance).toBe(600)
    expect(result.current).toBe(0.015)
    expect(result.power).toBe(0.135)
    result.readings.forEach((part, index) => {
      expect(part.voltage).toBeCloseTo((index + 1) * 1.5)
      expect(part.current).toBeCloseTo(result.current)
    })
  })

  it("uses one voltage and sums branch currents in parallel", () => {
    const result = calculate("parallel", "9")
    expect(result.resistance).toBeCloseTo(600 / 11)
    expect(result.current).toBeCloseTo(0.165)
    expect(result.readings.map(({ voltage }) => voltage)).toEqual([9, 9, 9])
    expect(result.readings.map(({ current }) => current)).toEqual([
      0.09, 0.045, 0.03,
    ])
  })

  it("matches Kirchhoff's laws and power balance in the mixed network", () => {
    const result = calculate("mixed", "9")
    expect(result.resistance).toBe(220)
    const [series, firstBranch, secondBranch] = result.readings
    expect(series.voltage + firstBranch.voltage).toBeCloseTo(9)
    expect(firstBranch.voltage).toBe(secondBranch.voltage)
    expect(firstBranch.current + secondBranch.current).toBeCloseTo(
      series.current
    )
    expect(series.current).toBeCloseTo(result.current)
    expect(series.power + firstBranch.power + secondBranch.power).toBeCloseTo(
      result.power
    )
  })

  it("preserves power when turning the source sign around and handles zero", () => {
    const positive = calculate("mixed", "9")
    const reverse = calculate("mixed", "-9")
    expect(reverse.current).toEqual(-positive.current)
    expect(reverse.readings.map(({ voltage }) => voltage)).toEqual(
      positive.readings.map(({ voltage }) => -voltage)
    )
    expect(reverse.readings.map(({ power }) => power)).toEqual(
      positive.readings.map(({ power }) => power)
    )
    expect(calculate("mixed", "0").readings).toEqual(
      Array.from({ length: 3 }, () => ({ voltage: 0, current: 0, power: 0 }))
    )
  })

  it("keeps series current and very small branch drops consistent", () => {
    const series = readInputs("series", "1e-100", [
      { value: "1e-300", unit: "Ω" },
      { value: "1", unit: "Ω" },
      { value: "1", unit: "Ω" },
    ])
    expect(series).toMatchObject({
      kind: "valid",
      network: { current: 5e-101 },
    })
    if (series.kind !== "valid")
      throw new Error("Expected valid series circuit")
    expect(series.network.readings[0].current).toBe(series.network.current)

    const mixed = readInputs("mixed", "1e150", [
      { value: "1e308", unit: "Ω" },
      { value: "1e-100", unit: "Ω" },
      { value: "1e-100", unit: "Ω" },
    ])
    if (mixed.kind !== "valid") throw new Error("Expected valid mixed circuit")
    expect(mixed.network.readings[1].voltage / 1e-259).toBeCloseTo(5)
    expect(mixed.network.readings[1].current / 1e-159).toBeCloseTo(5)

    const large = readInputs("series", "1e-15", [
      { value: "5e307", unit: "Ω" },
      { value: "5e307", unit: "Ω" },
      { value: "5e307", unit: "Ω" },
    ])
    if (large.kind !== "valid") throw new Error("Expected valid series circuit")
    expect(large.network.readings[0].voltage / 1e-15).toBeCloseTo(1 / 3)
  })

  it("reports missing or invalid values and out-of-range results", () => {
    expect(readInputs("mixed", "", resistors)).toEqual({ kind: "invalid" })
    expect(readInputs("mixed", "Infinity", resistors)).toEqual({
      kind: "invalid",
    })
    expect(
      readInputs("mixed", "9", [
        { value: "0", unit: "Ω" },
        resistors[1],
        resistors[2],
      ])
    ).toEqual({ kind: "invalid" })
    expect(
      readInputs("mixed", "9", [
        { value: "invalid", unit: "Ω" },
        resistors[1],
        resistors[2],
      ])
    ).toEqual({ kind: "invalid" })
    expect(
      readInputs("parallel", "1", [
        { value: "1e308", unit: "MΩ" },
        resistors[1],
        resistors[2],
      ])
    ).toEqual({ kind: "range" })
    expect(readInputs("mixed", "1e308", resistors)).toEqual({ kind: "range" })
  })
})
