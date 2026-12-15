import { Decimal } from "decimal.js"
import { expect, test } from "vitest"
import { calculate, formatAnswer, readNumber } from "./percentage"

test.each([
  ["12.5%", "en", "12.5"],
  ["%12,5", "tr", "12.5"],
  ["−1.500,25 %", "de", "-1500.25"],
  ["؜-١٢٫٥٪؜", "ar", "-12.5"],
  ["＋１２．５％", "ja", "12.5"],
  ["१,२३,४५६", "hi", "123456"],
  ["1e-23", "en", "1e-23"],
])("reads %s in %s", (text, lang, expected) => {
  expect(readNumber(text, lang, "percent")?.toString()).toBe(expected)
})

test("accepts a signed percentage copied from a Turkish result", () => {
  const { copy } = formatAnswer(new Decimal("-12.5"), "tr", "percent")
  expect(copy).toBe("-%12,5")
  expect(readNumber(copy, "tr", "percent")?.toString()).toBe("-12.5")
  expect(readNumber("-%-12,5", "tr", "percent")).toBe("invalid")
})

test("allows incomplete signs and rejects malformed numbers or stray percent signs", () => {
  expect(readNumber(" ", "en", "part")).toBeNull()
  expect(readNumber("−", "en", "whole")).toBeNull()
  expect(readNumber("20%", "en", "whole")).toBe("invalid")
  expect(readNumber("%12%", "en", "percent")).toBe("invalid")
  expect(readNumber("5,5", "en", "part")).toBe("invalid")
})

test.each([
  ["percent", "18", "72", "25"],
  ["part", "25", "72", "18"],
  ["whole", "18", "25", "72"],
  ["part", "0.1", "0.2", "0.0002"],
  ["part", "125", "-32", "-40"],
  ["percent", "-12", "-5", "240"],
  ["whole", "0", "12", "0"],
  ["part", "0", "0", "0"],
  ["part", "50", "18014398509481986", "9007199254740993"],
] as const)(
  "solves for %s with %s and %s",
  (target, first, second, expected) => {
    expect(
      calculate(target, new Decimal(first), new Decimal(second))?.toString()
    ).toBe(expected)
  }
)

test("cannot divide by zero, including zero over zero", () => {
  expect(calculate("whole", new Decimal(1), new Decimal(0))).toBeNull()
  expect(calculate("percent", new Decimal(0), new Decimal(0))).toBeNull()
})

test("retains exact cents on large totals", () => {
  expect(
    formatAnswer(new Decimal("9007199254740993.12"), "en", "whole").copy
  ).toBe("9007199254740993.12")
})

test("shows repeating percentages as approximate and keeps a clean localized copy", () => {
  expect(
    formatAnswer(
      new Decimal("33.3333333333333333333333333333"),
      "en",
      "percent"
    )
  ).toEqual({
    text: "33.3333333333%",
    copy: "33.3333333333%",
    approximate: true,
  })
  expect(formatAnswer(new Decimal("9007199254740993"), "de", "part")).toEqual({
    text: "9.007.199.254.740.993",
    copy: "9007199254740993",
    approximate: false,
  })
  expect(formatAnswer(new Decimal("1e-32"), "de", "whole").copy).toBe("1e-32")
  expect(formatAnswer(new Decimal("1e302"), "ar", "percent").text).toBe(
    "1e+302%"
  )
})
