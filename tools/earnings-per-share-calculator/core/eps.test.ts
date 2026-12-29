import { expect, it } from "vitest"
import { calculate, blank, example } from "./eps"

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

it("deducts preferred dividends once and respects the share count scale", () => {
  const data = calculate(example, "en")
  expect(data.result).toEqual({ eps: "2.50", available: "1,000,000" })
  expect(
    calculate({ income: "1,2", preferred: "0,2", shares: "0,4" }, "de").result
  ).toEqual({ eps: "2,50", available: "1" })
  expect(
    calculate({ income: "-50000", preferred: "", shares: "100000" }, "en")
      .result?.eps
  ).toBe("-0.50")
})
it("retains small losses, zeros and full precision through division", () => {
  const eps = (income: string, preferred: string, shares: string) =>
    calculate({ income, preferred, shares }, "en").result?.eps
  expect(eps("0", "0", "20")).toBe("0.00")
  expect(eps("5", "6", "100000000")).toBe("-0.00000001")
  expect(eps("." + "0".repeat(46) + "1", "", "3" + "0".repeat(47))).toBe(
    "0." + "0".repeat(94) + "3".repeat(15)
  )
  expect(eps("1.0000004", "1", "0.0000002")).toBe("2.00")
  expect(eps("1", "0", "3")).toBe("0.333333")
  expect(eps("1.2345675", "0", "1")).toBe("1.234568")
})
it("validates every field even when the calculation is incomplete", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  expect(
    calculate({ income: "1e6", preferred: "-1", shares: "0" }, "en").errors
  ).toEqual({ income: "invalid", preferred: "nonnegative", shares: "positive" })
  expect(
    calculate({ ...example, shares: "1".repeat(49) }, "en").errors.shares
  ).toBe("tooLong")
  expect(
    calculate({ ...example, income: "1234567891234567" }, "en").errors.income
  ).toBe("invalid")
})

it("keeps a one-cent preferred dividend in the displayed earnings and EPS", () => {
  const { result } = calculate(
    { income: "100000000000000", preferred: "0.01", shares: "100" },
    "en"
  )
  expect(result).toEqual({
    available: "99,999,999,999,999.99",
    eps: "999999999999.9999",
  })
})

it("matches already adjusted earnings without deducting preferred dividends twice", () => {
  // Bank of America 2024 Form 10-K, earnings per common share, in millions.
  const shares = "7855.5"
  const reported = calculate(
    { income: "27132", preferred: "1629", shares },
    "en"
  )
  const adjusted = calculate({ income: "25503", preferred: "", shares }, "en")
  expect(reported.result).toEqual({ available: "25,503", eps: "3.246515" })
  expect(adjusted.result).toEqual(reported.result)
})

it("does not treat a partial preferred dividend as zero", () => {
  const input = { ...example, preferred: "-" }
  expect(calculate(input, "en", "preferred")).toEqual({ errors: {} })
  expect(calculate(input, "en").errors.preferred).toBe("invalid")
})
