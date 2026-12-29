import { expect, it } from "vitest"
import { blank, calculate, example } from "./peg"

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
