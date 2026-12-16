import { expect, test } from "vitest"
import { convert } from "./notation"

test("converts and re-reads four equivalent forms, including negative engineering powers", () => {
  const expected = {
    decimal: "0.0000456",
    scientific: "4.56 × 10⁻⁵",
    e: "4.56E-5",
    engineering: "45.6 × 10⁻⁶",
  }
  for (const input of [
    ...Object.values(expected),
    "4.5600 * 10 ^ −5",
    "0.456x10^-4",
    "+456E-7",
  ])
    expect(convert(input, "en")).toEqual(expected)
  expect(convert("-3.2E+4", "en")).toEqual({
    decimal: "-32000",
    scientific: "-3.2 × 10⁴",
    e: "-3.2E4",
    engineering: "-32 × 10³",
  })
  expect(convert("-0.000", "en")).toEqual({
    decimal: "0",
    scientific: "0 × 10⁰",
    e: "0E0",
    engineering: "0 × 10⁰",
  })
})
test("uses locale separators without grouping and keeps E notation portable", () => {
  const expected = {
    decimal: "1234,5",
    scientific: "1,2345 × 10³",
    e: "1.2345E3",
    engineering: "1,2345 × 10³",
  }
  for (const input of ["1,2345e3", "1234.5", "1,2345 × 10⁺³", "1,2345·10^+3"])
    expect(convert(input, "de")).toEqual(expected)
  expect(convert("١٫٥e٢", "ar")).toMatchObject({ decimal: "150" })
  expect(convert("1.234", "de")).toMatchObject({ decimal: "1,234" })
})
test("keeps every digit outside floating-point range and bounds expansion", () => {
  expect(convert("9007199254740993123456789", "en")).toMatchObject({
    e: "9.007199254740993123456789E24",
  })
  expect(convert("1e-10000", "en")).toMatchObject({
    decimal: "0." + "0".repeat(9999) + "1",
    engineering: "100 × 10⁻¹⁰⁰⁰²",
  })
  expect(convert("1e10000", "en")).toMatchObject({
    decimal: "1" + "0".repeat(10000),
  })
  for (const value of [
    "1e-10001",
    "11e10000",
    "1e" + "9".repeat(500),
    "1".repeat(12001),
  ])
    expect(convert(value, "en")).toBe("limit")
  expect(convert(" ", "en")).toBeNull()
  for (const value of [
    "1e2x10^2",
    "1x10^2x10^3",
    "×10⁴",
    "1x10",
    "1,000",
    "1e",
    "1/2",
    "π",
    "1 × 10^-2.5",
  ])
    expect(convert(value, "en")).toBe("invalid")
})

test("understands powers of ten with an implicit coefficient", () => {
  expect(convert("10⁻³", "en")).toEqual(convert("10^-3", "en"))
  expect(convert("10^3", "en")).toMatchObject({ decimal: "1000" })
})
test("handles signed implicit powers of ten and localized digits", () => {
  expect(convert("−10⁻³", "en")).toEqual(convert("-0.001", "en"))
  expect(convert("-10^3", "en")).toEqual(convert("-1000", "en"))
  expect(convert("+10⁰", "en")).toEqual(convert("1", "en"))
  expect(convert("١٫٢×١٠^٣", "ar")).toEqual(convert("1200", "ar"))
  expect(convert("२ × १०⁻³", "hi")).toEqual(convert("0.002", "hi"))
  expect(convert("2 × -10^3", "en")).toBe("invalid")
})
test("keeps the final nonzero digit after a long run of zeros", () => {
  const text = "1." + "0".repeat(11996) + "1"
  expect(convert(text, "en")).toMatchObject({ decimal: text })
})
