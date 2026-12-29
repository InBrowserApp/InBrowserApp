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
it("normalizes forces before division and keeps tiny results", () => {
  expect(
    calculate(
      "coefficient",
      { ...blank, normal: "1", friction: "1" },
      { normal: "kgf", friction: "lbf" },
      "en"
    ).result
  ).toBe("0.45359237")
  expect(
    calculate(
      "normal",
      { ...blank, friction: "0.00000000001", coefficient: "2" },
      { normal: "kN", friction: "N" },
      "en"
    ).result
  ).toBe("0.000000000000005")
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
