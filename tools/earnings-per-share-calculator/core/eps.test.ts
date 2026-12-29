import { expect, it } from "vitest"
import { calculate } from "./eps"

it("reads localized losses and fractional share counts", () => {
  for (const [lang, income, shares] of [
    ["ar", "−١٫٢", "٠٫٤"],
    ["hi", "-१.२", "०.४"],
    ["th", "-๑.๒", "๐.๔"],
    ["ja", "－１．２", "０．４"],
    ["fr", "−1,2", "0,4"],
  ] as const) {
    const { result } = calculate({ income, preferred: "", shares }, lang)
    expect(result?.eps).toBe(
      (-3).toLocaleString(lang, { minimumFractionDigits: 2 })
    )
  }
})

it("rejects malformed preferred dividends instead of silently using zero", () => {
  for (const preferred of ["1,000", "$10", "bad"]) {
    expect(calculate({ income: "5", preferred, shares: "10" }, "en")).toEqual({
      errors: { preferred: "invalid" },
    })
  }
})
