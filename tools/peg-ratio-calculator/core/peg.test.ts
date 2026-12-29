import { expect, it } from "vitest"
import { blank, calculate, example } from "./peg"

it("uses percentage points and gets the same result from both examples", () => {
  for (const mode of ["direct", "shares"] as const) {
    expect(calculate(example, mode, "en").result).toEqual({
      peg: "1.2",
      pe: "18×",
      growth: "15%",
    })
  }
  expect(
    calculate({ ...example, growth: "0.15" }, "direct", "en").result?.peg
  ).toBe("120")
  expect(
    calculate({ ...example, pe: "18,75", growth: "12,5 %" }, "direct", "de")
      .result?.peg
  ).toBe("1,5")
})

it("uses unrounded earnings multiples and keeps tiny ratios nonzero", () => {
  const input = { ...blank, price: "1", eps: "3", growth: "3" }
  expect(calculate({ ...input, eps: "6" }, "shares", "en").result?.peg).toBe(
    "0.05555555556"
  )
  expect(calculate(input, "shares", "en").result?.peg).toBe("0.1111111111")
  expect(
    calculate({ ...input, price: "0.00000000009" }, "shares", "en").result?.peg
  ).toBe("0.00000000001")
})
it("rejects nonpositive values and invalid formats in active fields only", () => {
  expect(
    calculate(
      { ...blank, price: "-1", eps: "0", growth: "-10" },
      "shares",
      "en"
    ).errors
  ).toEqual({ price: "positive", eps: "earnings", growth: "increase" })
  expect(
    calculate({ ...blank, pe: "0", growth: "1e2" }, "direct", "en").errors
  ).toEqual({ pe: "multiple", growth: "invalid" })
  expect(
    calculate({ ...blank, pe: "2".repeat(49) }, "direct", "en").errors.pe
  ).toBe("tooLong")
  expect(
    calculate({ ...example, price: "bad" }, "direct", "en").result?.peg
  ).toBe("1.2")
})

it.each([
  ["tr", "18×", "%15,5", "%15,5", "1,161290323"],
  ["fr", "18 x", "15,5 %", "15,5\u00a0%", "1,161290323"],
  ["ja", "１８×", "１５％", "15%", "1.2"],
  [
    "ar",
    "١٨×",
    "١٥٪",
    new Intl.NumberFormat("ar", { style: "percent" }).format(0.15),
    (1.2).toLocaleString("ar"),
  ],
])(
  "accepts a pasted P/E and percentage in %s",
  (lang, pe, growth, percent, peg) => {
    const { result } = calculate({ ...blank, pe, growth }, "direct", lang)
    expect(result).toMatchObject({ growth: percent, peg })
  }
)
it.each([
  ["18××", "15"],
  ["18", "15%%"],
  ["18", "1%5"],
  ["18", "15×"],
])("rejects misplaced units in %s and %s", (pe, growth) => {
  expect(
    calculate({ ...blank, pe, growth }, "direct", "en").result
  ).toBeUndefined()
})

it("reads and copies localized growth percentages without changing their scale", () => {
  for (const lang of ["tr", "de", "fr", "en"]) {
    const growth = (0.125).toLocaleString(lang, {
      style: "percent",
      maximumFractionDigits: 1,
    })
    const { result } = calculate({ ...example, growth }, "direct", lang)
    expect(result?.growth).toBe(growth)
    expect(result?.peg).toBe((1.44).toLocaleString(lang))
  }
})

it("rejects repeated percent signs and percentages outside the growth field", () => {
  const { errors } = calculate(
    { ...example, growth: "%15%", pe: "18%" },
    "direct",
    "tr"
  )
  expect(errors).toEqual({ growth: "invalid", pe: "invalid" })
})
