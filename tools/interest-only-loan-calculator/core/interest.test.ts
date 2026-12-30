import { expect, it } from "vitest"
import { blank, example, calculate } from "./interest"

it("keeps principal unchanged for five years and repays it over the remaining 25", () => {
  expect(calculate(example, "en").result).toEqual({
    before: "1,200.00",
    after: "1,546.32",
    increase: "346.32",
    interest: "295,897.01",
    difference: "17,885.36",
  })
})

it("rounds half cents and handles zero interest with localized decimals", () => {
  expect(
    calculate({ amount: "100,01", months: "4", only: "2", rate: "0" }, "de")
      .result
  ).toEqual({
    before: "0,00",
    after: "50,01",
    increase: "50,01",
    interest: "0,00",
    difference: "0,00",
  })
  expect(calculate({ ...example, amount: "0.01" }, "en").result?.after).toBe(
    "< 0.01"
  )
})

it("includes the first phase when only one principal payment remains", () => {
  expect(
    calculate({ amount: "1000", rate: "12", months: "2", only: "1" }, "en")
      .result
  ).toEqual({
    before: "10.00",
    after: "1,010.00",
    increase: "1,000.00",
    interest: "20.00",
    difference: "4.98",
  })
})
it("checks bounds without showing errors for incomplete fields", () => {
  expect(calculate(blank, "en")).toEqual({ errors: {}, result: null })
  for (const [key, values] of Object.entries({
    amount: ["0", "-1", "1.002", "1000000000000"],
    rate: ["-1", "100.01", "1e1"],
    months: ["1", "3.1", "601"],
    only: ["0", "360", "600", "3.1"],
  })) {
    for (const value of values)
      expect(calculate({ ...example, [key]: value }, "en").errors).toEqual({
        [key]: true,
      })
  }
  expect(
    calculate({ ...example, months: "600", rate: "6", only: "599" }, "en")
      .result
  ).not.toBeNull()
  expect(calculate({ ...example, months: "", only: "3" }, "en").errors).toEqual(
    {}
  )
})

it("keeps sub-cent increases positive and rounds exact half cents only at display", () => {
  expect(
    calculate(
      { amount: "205424944706.89", rate: "100", months: "510", only: "509" },
      "en"
    ).result?.interest
  ).toBe("8,730,560,150,042.83")
  expect(
    calculate({ amount: "240000", rate: "100", months: "600", only: "1" }, "en")
      .result
  ).toMatchObject({
    increase: "< 0.01",
    difference: "< 0.01",
  })
})
