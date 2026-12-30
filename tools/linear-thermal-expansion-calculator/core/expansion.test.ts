import { expect, it } from "vitest"
import { calculate, defaults } from "./expansion"
const rail = { length: "10", start: "20", end: "70", coefficient: "" }
const custom = { ...defaults, material: "custom" } as const
it("computes the signed change, including inch and Fahrenheit conversions", () => {
  const expected = {
    change: "+6 mm / +0.236220472441 in",
    final: "10.006 m",
    difference: "+50 K",
  }
  expect(calculate(rail, defaults, "en").result).toEqual(expected)
  expect(
    calculate(
      { ...rail, start: "68", end: "158" },
      { ...defaults, temperature: "°F" },
      "en"
    ).result
  ).toEqual(expected)
  expect(
    calculate({ ...rail, start: "70", end: "20" }, defaults, "en").result?.final
  ).toBe("9.994 m")
  expect(
    calculate(
      { ...rail, start: "0", end: "100" },
      { ...defaults, temperature: "K", lengthUnit: "ft", material: "aluminum" },
      "en"
    ).result?.change
  ).toBe("+7.62 mm / +0.3 in")
})
it("supports local decimal input, small changes and negative or zero expansion", () => {
  expect(
    calculate({ ...rail, length: "１０，５", coefficient: "−๒" }, custom, "de")
      .result?.final
  ).toBe("10,49895 m")
  expect(
    calculate({ ...rail, coefficient: "0" }, custom, "en").result?.change
  ).toBe("0 mm / 0 in")
  expect(
    calculate({ ...rail, coefficient: "1e-10" }, custom, "en").result?.change
  ).toContain("+5E-11 mm")
  expect(
    calculate({ ...rail, length: "1e16" }, defaults, "en").result?.final
  ).toBe("1.0006E16 m")
})
it("reports only actionable errors and rejects nonphysical lengths", () => {
  expect(calculate(rail, custom, "en")).toEqual({ errors: {} })
  for (const length of ["1e17", "1e-17", "?", "12345678901234567"])
    expect(calculate({ ...rail, length }, defaults, "en").errors.length).toBe(
      "invalid"
    )
  expect(
    calculate(
      { ...rail, length: "0", start: "-273.16", end: "-273.15" },
      defaults,
      "en"
    ).errors
  ).toEqual({ length: "positive", start: "cold" })
  expect(
    calculate(
      { ...rail, end: "-459.68" },
      { ...defaults, temperature: "°F" },
      "en"
    ).errors.end
  ).toBe("cold")
  expect(
    calculate({ ...rail, coefficient: "-20000" }, custom, "en").range
  ).toBe(true)
  expect(
    calculate(
      { ...rail, coefficient: "-36000" },
      { ...custom, temperature: "°F" },
      "en"
    ).range
  ).toBe(true)
})
it("rounds the decimal result before converting it to a localized number", () => {
  const result = calculate(
    { length: "1", coefficient: "1000", start: "1e-16", end: "1.234567890125" },
    custom,
    "en"
  ).result
  expect(
    calculate(
      { length: "1", coefficient: "0.00000499999999", start: "0", end: "1" },
      custom,
      "en"
    ).result?.final
  ).toBe("1 m")
  expect(result?.difference).toBe("+1.23456789012 K")
  expect(result?.change).toContain("+1.23456789012 mm")
})
