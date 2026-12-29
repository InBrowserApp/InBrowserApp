import { expect, it } from "vitest"
import { calculate, example } from "./peg"

it("reads and copies localized growth percentages without changing their scale", () => {
  for (const lang of ["tr", "de", "fr", "en"]) {
    const growth = (0.125).toLocaleString(lang, {
      style: "percent",
      maximumFractionDigits: 1,
    })
    const { result } = calculate({ ...example.direct, growth }, "direct", lang)
    expect(result?.growth).toBe(growth)
    expect(result?.peg).toBe((1.44).toLocaleString(lang))
  }
})

it("rejects repeated percent signs and percentages outside the growth field", () => {
  const { errors } = calculate(
    { ...example.direct, growth: "%15%", pe: "18%" },
    "direct",
    "tr"
  )
  expect(errors).toEqual({ growth: "invalid", pe: "invalid" })
})
