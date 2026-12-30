import { expect, it } from "vitest"
import { calculate, blank } from "./capm"

const sample = { riskFree: "4", beta: "1.2", market: "9", premium: "5" }
it("subtracts the risk-free rate exactly once when a total return is provided", () => {
  const a = calculate({ ...sample, premium: "ignored" }, "market", "en").result!
  const b = calculate({ ...sample, market: "ignored" }, "premium", "en").result!
  expect(a).toEqual(b)
  expect(a.cost.toString()).toBe("10")
  expect(a.extra.toString()).toBe("6")
  expect(a.market.toString()).toBe("9")
  expect(a.premium.toString()).toBe("5")
})
it.each([
  ["0", "4"],
  ["1", "9"],
  ["−1.5", "-3.5"],
])("handles beta %s", (beta, cost) => {
  expect(
    calculate({ ...sample, beta }, "market", "en").result!.cost.toString()
  ).toBe(cost)
})
it("preserves small differences between large rates and removes invalid results", () => {
  const r = calculate(
    {
      ...sample,
      riskFree: "9999999999999999",
      market: "9999999999999998",
      beta: "9999999999999998",
    },
    "market",
    "en"
  )
  expect(r.result!.cost.toString()).toBe("1")
  expect(calculate(blank, "market", "en")).toEqual({ errors: [] })
  expect(
    calculate(
      { ...sample, riskFree: "1e2", beta: "1".repeat(17) },
      "market",
      "en"
    )
  ).toEqual({ errors: ["riskFree", "beta"] })
})
it("accepts negative localized rates and full-width numbers", () => {
  const r = calculate(
    { ...sample, riskFree: "-0,5", beta: "１，２", premium: "-5" },
    "premium",
    "de"
  )
  expect(r.result!.cost.toString()).toBe("-6.5")
})
