import { expect, it } from "vitest"
import { calculate, formatResults } from "./rate"

function rates(amount: string, payment: string, months: string, lang = "en") {
  return calculate({ amount, payment, months }, lang).result!
}

it("matches the RATE example and distinguishes the two annual rates", () => {
  const data = rates("8000", "200", "48")
  expect(data.monthly.toNumber()).toBeCloseTo(0.007701472488202, 14)
  expect(formatResults(data, "en")).toEqual({
    nominal: "9.2418%",
    monthly: "0.7701%",
    effective: "9.6435%",
    interest: "1,600.00",
    total: "9,600.00",
  })
})

it("handles one installment, zero interest and a one-cent shortfall", () => {
  expect(rates("100", "101", "1").nominal.toString()).toBe("0.12")
  const zero = rates("0.3", "0.1", "3")
  expect(zero.effective.isZero()).toBe(true)
  expect(
    calculate({ amount: "0.31", payment: "0.1", months: "3" }, "en").shortfall
  ).toBe(true)
})

it("keeps cents and small positive rates at the amount and term limits", () => {
  const near = rates("999999999999.99", "500000000000", "2")
  expect(near.interest.toString()).toBe("0.01")
  expect(formatResults(near, "en").nominal).toBe("0.000000000008%")
  const large = formatResults(rates("0.01", "1000000000000", "600"), "en")
  expect(large.interest).toBe("599,999,999,999,999.99")
  expect(large.effective).toBe("1E170%")
})

it("accepts local decimal marks and digits without guessing grouping", () => {
  expect(rates("30,15", "10,05", "3", "de").interest.isZero()).toBe(true)
  expect(rates("٣٠٫١٥", "١٠٫٠٥", "٣", "ar").interest.isZero()).toBe(true)
  expect(rates("8,000", "200", "48")).toBeNull()
  expect(rates("8.000", "200", "48")).toBeNull()
  expect(rates("8,000", "200", "48", "de")).toBeNull()
  expect(rates("8000", "200.000", "48")).toBeNull()
  expect(rates("8000", "200", "48.000")).toBeNull()
})

it("requires valid monthly terms and cent amounts", () => {
  for (const months of ["0", "1.5", "601", "a", "1e2"])
    expect(rates("10", "20", months)).toBeNull()
  for (const amount of [
    "0",
    "-5",
    "1000000000001",
    "0.005",
    "1e3",
    "x".repeat(33),
  ])
    expect(rates(amount, "10", "12")).toBeNull()
})
