import { expect, test } from "vitest"
import { calculate, blank } from "./capm"

test("reads the signed percent prefix used in Turkish CAPM results", () => {
  const input = { riskFree: "-%2,5", market: "%4", beta: "1,2", premium: "" }
  const { result } = calculate(input, "market", "tr")
  expect(result?.cost.toString()).toBe("5.3")
  expect(
    calculate({ ...input, beta: "%1,2" }, "market", "tr").errors
  ).toContain("beta")
  expect(
    calculate({ ...input, market: "-%4%" }, "market", "tr").errors
  ).toContain("market")
})

test("accepts a single percent sign only for rates", () => {
  const input = { ...blank, riskFree: "%4", beta: "1.2", market: "９％" }
  expect(calculate(input, "market", "en").result?.cost.toFixed()).toBe("10")
  expect(
    calculate({ ...input, riskFree: "%4%", beta: "120%" }, "market", "en")
      .errors
  ).toEqual(["riskFree", "beta"])
})
