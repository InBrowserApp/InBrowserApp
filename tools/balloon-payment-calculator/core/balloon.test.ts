import { expect, it } from "vitest"
import { blank, example, calculate } from "./balloon"

it("includes the maturity month's installment exactly once", () => {
  expect(calculate(example, "en").result).toEqual({
    monthly: "599.55",
    extra: "93,054.37",
    final: "93,653.92",
    total: "129,027.37",
    interest: "29,027.37",
  })
})
it("rounds scheduled payments and pays the residual on the same date", () => {
  expect(
    calculate({ amount: "100,01", months: "4", due: "2", rate: "0" }, "de")
      .result
  ).toEqual({
    monthly: "25,00",
    extra: "50,01",
    final: "75,01",
    total: "100,01",
    interest: "0,00",
  })
  expect(
    calculate({ amount: "100.02", months: "4", due: "3", rate: "0" }, "en")
      .result?.monthly
  ).toBe("25.01")
})
it("does not show a balloon if cent rounding exhausts principal by maturity", () => {
  for (const amount of ["0.01", "0.02"])
    expect(calculate({ ...example, amount, due: "2" }, "en")).toMatchObject({
      result: null,
      rounding: true,
    })
})
it("checks bounds without showing errors for incomplete fields", () => {
  expect(calculate(blank, "en")).toEqual({ errors: {}, result: null })
  for (const [key, values] of Object.entries({
    amount: ["0", "-1", "1.002", "1000000000000"],
    rate: ["-1", "100.01", "1e1"],
    months: ["2", "3.1", "601"],
    due: ["1", "360", "600", "3.1"],
  })) {
    for (const value of values)
      expect(calculate({ ...example, [key]: value }, "en").errors).toEqual({
        [key]: true,
      })
  }
  expect(
    calculate({ ...example, months: "600", rate: "6", due: "599" }, "en").result
  ).not.toBeNull()
  expect(
    calculate({ ...example, months: "600", rate: "100", due: "599" }, "en")
  ).toMatchObject({ errors: {}, rounding: true, result: null })
  expect(calculate({ ...example, months: "", due: "3" }, "en").errors).toEqual(
    {}
  )
})

it("reduces principal by at least one cent in the first month", () => {
  expect(
    calculate({ ...example, amount: "1", rate: "12", due: "2" }, "en").result
  ).toEqual({
    monthly: "0.02",
    extra: "0.98",
    final: "1.00",
    interest: "0.02",
    total: "1.02",
  })
  expect(
    calculate({ ...example, rate: "30", months: "600", due: "480" }, "en")
      .result
  ).toMatchObject({ monthly: "2,500.01", extra: "48,433.05" })
})
