import { expect, it } from "vitest"
import { blank, calculate, defaults } from "./friction"

it("calculates limiting friction and accepts coefficients above one", () => {
  expect(
    calculate(
      "friction",
      { ...blank, normal: "100", coefficient: "0,4" },
      defaults,
      "de"
    ).result
  ).toBe("40")
  expect(
    calculate(
      "friction",
      { ...blank, normal: "2", coefficient: "1.5" },
      { normal: "kN", friction: "N" },
      "en"
    ).result
  ).toBe("3000")
})
it("distinguishes a zero result from an indeterminate or impossible load", () => {
  const sample = { ...blank, friction: "0", coefficient: "0" }
  expect(calculate("normal", sample, defaults, "en").error).toBe("unknown")
  expect(
    calculate("normal", { ...sample, friction: "1" }, defaults, "en").error
  ).toBe("impossible")
  expect(
    calculate("normal", { ...sample, coefficient: "1" }, defaults, "en").result
  ).toBe("0")
})
it("identifies invalid fields without warning on an unfinished pair", () => {
  expect(calculate("friction", blank, defaults, "en")).toEqual({ errors: {} })
  expect(
    calculate(
      "friction",
      { ...blank, normal: "1e3", coefficient: "1".repeat(49) },
      defaults,
      "en"
    ).errors
  ).toEqual({ normal: "invalid", coefficient: "tooLong" })
  expect(
    calculate("coefficient", { ...blank, normal: "−1" }, defaults, "en").errors
      .normal
  ).toBe("invalid")
})

it("uses the same contact load in all three mixed-unit calculations", () => {
  // A pound-force is exactly 0.45359237 kilogram-force.
  const units = { friction: "lbf", normal: "kgf" } as const
  const values = { friction: "2", normal: "0.45359237", coefficient: "2" }
  for (const target of ["friction", "normal", "coefficient"] as const) {
    const input = { ...values, [target]: "" }
    expect(calculate(target, input, units, "en").result).toBe(values[target])
  }
})

it("rounds once, after converting to the selected output unit", () => {
  const input = { friction: "1", normal: "", coefficient: "3" }
  const units = { friction: "lbf", normal: "mN" } as const
  expect(calculate("normal", input, units, "en").result).toBe("1482.740538")
})

it("preserves small positive forces without displaying them as zero", () => {
  const input = { friction: "", normal: "0.0000000001", coefficient: "0.025" }
  expect(calculate("friction", input, defaults, "en").result).toBe(
    "0.0000000000025"
  )
})
