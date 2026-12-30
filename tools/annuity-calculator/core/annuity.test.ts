import { expect, it } from "vitest"
import { blank, example, calculate } from "./annuity"
it("moves all payments one period earlier without moving the valuation dates", () => {
  expect(calculate(example, "en").result).toEqual({
    payment: "100.00",
    present: "248.69",
    future: "331.00",
    total: "300.00",
  })
  expect(calculate({ ...example, timing: "begin" }, "en").result).toMatchObject(
    { present: "273.55", future: "364.10" }
  )
})
it("inverts either lump sum and calculates total before rounding", () => {
  expect(
    calculate({ ...example, known: "future", amount: "331" }, "en").result
  ).toEqual(calculate(example, "en").result)
  expect(
    calculate({ ...example, known: "present", amount: "100", rate: "0" }, "en")
      .result
  ).toEqual({
    payment: "33.33",
    present: "100.00",
    future: "100.00",
    total: "100.00",
  })
  expect(
    calculate({ ...example, known: "present", amount: "100", count: "1" }, "en")
      .result?.payment
  ).toBe("110.00")
})
it("handles half-cent ties, smaller amounts and localized fractions", () => {
  expect(
    calculate(
      { ...example, amount: "0.01", known: "future", count: "2", rate: "0" },
      "en"
    ).result?.payment
  ).toBe("0.01")
  expect(
    calculate({ ...example, amount: "0,01", known: "future", rate: "0" }, "de")
      .result?.payment
  ).toBe("< 0,01")
  expect(
    calculate(
      {
        ...example,
        amount: "100,50",
        count: "2",
        rate: "4",
        frequency: "quarterly",
      },
      "de"
    ).result?.future
  ).toBe("202,01")
})
it("checks whole counts and nominal rate boundaries without errors for blanks", () => {
  expect(calculate(blank, "en")).toEqual({ errors: {}, result: null })
  for (const amount of ["0", "-1", "1.002", "1e2", "1000000000000"])
    expect(calculate({ ...example, amount }, "en").errors.amount).toBe(true)
  for (const rate of ["-1", "NaN", "0.00001", "100.0001"])
    expect(calculate({ ...example, rate }, "en").errors.rate).toBe(true)
  for (const count of ["0", "-1", "1.1", "101"])
    expect(calculate({ ...example, count }, "en").errors.count).toBe(true)
  expect(
    calculate(
      { ...example, count: "1200", frequency: "monthly", rate: "0.0001" },
      "en"
    ).result?.future
  ).toBe("120,006.00")
})
