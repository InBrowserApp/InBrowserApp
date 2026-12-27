import { expect, it } from "vitest"
import { convert } from "./words"

it("spells hundreds and a final small group in both styles", () => {
  expect(convert("1245.50", "en")).toEqual({
    us: "one thousand two hundred forty-five point five zero",
    uk: "one thousand two hundred and forty-five point five zero",
    usd: "one thousand two hundred forty-five dollars and fifty cents",
    check: "One thousand two hundred forty-five and 50/100",
  })
  expect(convert("101000006", "en")).toMatchObject({
    us: "one hundred one million six",
    uk: "one hundred and one million and six",
  })
  expect(convert("1100", "en")).toMatchObject({
    uk: "one thousand one hundred",
  })
})

it("retains digits beyond IEEE 754 precision", () => {
  expect(convert("100000000000000000001", "en")).toMatchObject({
    uk: "one hundred quintillion and one",
  })
  expect(convert("9007199254740993", "en")).toMatchObject({
    us: "nine quadrillion seven trillion one hundred ninety-nine billion two hundred fifty-four million seven hundred forty thousand nine hundred ninety-three",
  })
})

it("uses local decimal marks and singular money units without rounding", () => {
  const one = convert("+001,010", "fr")
  expect(one).toMatchObject({
    usd: "one dollar and one cent",
    check: "One and 01/100",
    uk: "one point zero one zero",
  })
  expect(convert("１．０１０", "ja")).toEqual(one)
  expect(convert("١٫٠١٠", "ar")).toEqual(one)
  expect(convert("-0.00", "en")).toMatchObject({
    check: "Zero and 00/100",
    usd: "zero dollars and zero cents",
  })
  expect(convert(".5", "en")).toMatchObject({ check: "Zero and 50/100" })
  expect(convert("−0.01", "en")).toEqual({
    us: "minus zero point zero one",
    uk: "minus zero point zero one",
  })
  expect(convert("2.005", "en")).toEqual({
    us: "two point zero zero five",
    uk: "two point zero zero five",
  })
})

it("rejects ambiguous separators, exponents and out-of-range strings", () => {
  for (const v of ["1,234", "3e7", "4.5.6", "$10", "0x21"])
    expect(convert(v, "en").error).toBe("invalid")
  for (const v of ["1".repeat(22), "0." + "0".repeat(21), "1".repeat(65)])
    expect(convert(v, "en").error).toBe("limit")
  expect(
    convert("+" + "9".repeat(21) + "." + "9".repeat(20), "en").error
  ).toBeUndefined()
})

it("accepts direction marks on full-length signed decimals", () => {
  const number = "-123456789012345678901.01234567890123456789"
  const expected = convert(number, "en")
  expect(expected.us).toContain("minus one hundred")
  expect(convert("\u200e" + number, "he")).toEqual(expected)
  expect(convert("\u061c" + number.replace(".", "٫"), "ar")).toEqual(expected)
})
