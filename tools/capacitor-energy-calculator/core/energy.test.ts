import { expect, it } from "vitest"
import { calculate, defaults, fields } from "./energy"
const example = { energy: "0.072", capacitance: "1000", voltage: "12" }
it.each(fields)("solves for %s with the same charge", (target) => {
  const r = calculate(target, example, defaults, "en")
  expect(r.result?.toString()).toBe(example[target])
  expect(r.charge?.toString()).toBe("0.012")
})
it("uses SI prefixes and watt-hours across inputs and outputs", () => {
  const r = calculate(
    "energy",
    { ...example, voltage: "12000", capacitance: "1000000" },
    { energy: "Wh", capacitance: "nF", voltage: "mV", charge: "µC" },
    "en"
  )
  expect(r.result?.toString()).toBe("0.00002")
  expect(r.charge?.toString()).toBe("12000")
})
it("handles zero and distinguishes impossible from underdetermined", () => {
  for (const energy of ["0", "1"])
    for (const voltage of ["0", "1"]) {
      const v = { ...example, energy, voltage }
      expect(calculate("capacitance", v, defaults, "en").issue).toBe(
        energy === "0" && voltage === "0"
          ? "indeterminate"
          : energy === "0" || voltage === "0"
            ? "impossible"
            : undefined
      )
    }
  expect(
    calculate(
      "voltage",
      { ...example, energy: "-0" },
      defaults,
      "en"
    ).result?.valueOf()
  ).toBe("0")
  expect(
    calculate(
      "energy",
      { ...example, voltage: "0" },
      defaults,
      "en"
    ).charge?.valueOf()
  ).toBe("0")
})
it("reports invalid inputs and allows unfinished numbers during editing", () => {
  const check = (capacitance: string, editing = false) =>
    calculate(
      "energy",
      { ...example, capacitance },
      defaults,
      "en",
      editing ? "capacitance" : undefined
    )
  expect(check("0", true).errors).toEqual({})
  expect(check("0").errors.capacitance).toBe("positive")
  expect(check("1e", true).errors).toEqual({})
  expect(check("NaN").errors.capacitance).toBe("invalid")
  expect(check("1e101").errors.capacitance).toBe("limit")
  expect(
    calculate("energy", { ...example, voltage: "-1" }, defaults, "en").errors
      .voltage
  ).toBe("nonnegative")
})

it.each([
  ["capacitance", "14.0000000035", "2.0000000005"],
  ["voltage", "0.277777778388888889225", "5.0000000055"],
] as const)(
  "keeps charge at the exact rounding midpoint when solving for %s",
  (target, energy, expected) => {
    const r = calculate(
      target,
      { energy, voltage: "14", capacitance: "45" },
      { ...defaults, capacitance: "F" },
      "en"
    )
    expect(r.charge?.toString()).toBe(expected)
  }
)

it("waits for voltage when only energy is available", () => {
  expect(
    calculate("capacitance", { ...example, voltage: "" }, defaults, "en")
  ).toEqual({ errors: {} })
})
