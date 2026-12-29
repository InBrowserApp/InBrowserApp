import { expect, it } from "vitest"
import { blank, calculate } from "./peg"

it.each([
  ["tr", "18×", "%15,5", "%15,5", "1,161290323"],
  ["fr", "18 x", "15,5 %", "15,5\u00a0%", "1,161290323"],
  ["ja", "１８×", "１５％", "15%", "1.2"],
  [
    "ar",
    "١٨×",
    "١٥٪",
    new Intl.NumberFormat("ar", { style: "percent" }).format(0.15),
    "1.2",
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
  ["18", "%15%"],
  ["18", "15%%"],
  ["18%", "15"],
  ["18", "1%5"],
  ["18", "15×"],
])("rejects misplaced units in %s and %s", (pe, growth) => {
  expect(
    calculate({ ...blank, pe, growth }, "direct", "en").result
  ).toBeUndefined()
})
