import { expect, it } from "vitest"
import { calculate } from "./fee"

it.each([
  ["100", "3", "0.30", 2, "103.40"],
  ["100", "2.9", "0.30", 2, "103.30"],
  ["1", "50", "0", 0, "2"],
  ["100", "2.5", "0", 0, "103"],
  ["1.000", "0", "0.175", 3, "1.175"],
  ["0.01", "99.99", "0", 2, "50.01"],
  ["0.01", "1", "0", 2, "0.01"],
])(
  "finds the minimum gross to net %s at %s percent with %s fixed",
  (amount, rate, fixed, places, expected) => {
    const result = calculate(
      { amount, rate, fixed },
      "en",
      true,
      places
    ).result!
    expect(result.gross.toFixed(places)).toBe(expected)
    expect(result.net.eq(amount)).toBe(true)
  }
)
it("rounds fees half up, including when the fixed fee creates a loss", () => {
  const result = calculate(
    { amount: "0.50", rate: "1", fixed: "0.505" },
    "en",
    false,
    2
  ).result!
  expect(result.fee.toString()).toBe("0.52")
  expect(result.net.toString()).toBe("-0.02")
  expect(result.effective.toString()).toBe("1.04")
})
it("preserves localized precision beyond safe integer range", () => {
  const result = calculate(
    { amount: "1.000.000.000.000.000,07", rate: "0", fixed: "0,08" },
    "de",
    false,
    2
  ).result!
  expect(result.net.toString()).toBe("999999999999999.99")
})
it("rejects nonpositive rounded amounts, negative fees and rates outside [0,100)", () => {
  expect(
    calculate({ amount: "0.004", rate: "100", fixed: "-0.001" }, "en", true, 2)
  ).toEqual({ errors: { amount: true, rate: true, fixed: true }, result: null })
  expect(
    calculate({ amount: "1", rate: "-1", fixed: "0" }, "en", false, 2).result
  ).toBeNull()
})

it("rejects a pasted rate too precise to distinguish from 100% in the reverse calculation", () => {
  const input = { amount: "1", fixed: "0", rate: "99." + "9".repeat(1000) }
  const { result, errors } = calculate(input, "en", true, 2)
  expect(result).toBeNull()
  expect(errors.rate).toBe(true)
})
