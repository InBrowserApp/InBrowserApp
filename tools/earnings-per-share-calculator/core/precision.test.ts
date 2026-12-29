import { expect, it } from "vitest"
import { calculate } from "./eps"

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
