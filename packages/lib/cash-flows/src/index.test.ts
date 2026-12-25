import { expect, test } from "vitest"
import { discountedFlows, parseInvestment, rounded } from "./index"

test("keeps exact fractional cents for a sequence of small receipts", () => {
  const schedule = [...discountedFlows([1n, 2n], 1000000n)]
  expect(
    schedule.map((row) => rounded(row.discounted, row.denominator))
  ).toEqual([1n, 1n])
  const last = schedule[1]!
  expect(last.total).toBe(last.denominator)
  expect(rounded(-1n, 2n)).toBe(-1n)
})
test("uses each caller's limits before parsing the schedule", () => {
  const input = { cost: "0", rate: "1000", flows: "1\n0" }
  expect(
    parseInvestment(input, "en", { periods: 2, characters: 3 })
  ).toMatchObject({ cost: 0n, rate: 10000000n, flows: [100n, 0n], errors: {} })
  for (const limits of [
    { periods: 1, characters: 3 },
    { periods: 2, characters: 2 },
  ])
    expect(parseInvestment(input, "en", limits).errors.flows).toBe("limit")
})
