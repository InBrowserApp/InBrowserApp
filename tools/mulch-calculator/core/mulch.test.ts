import { expect, it } from "vitest"
import { estimate, initial } from "./mulch"
it("prices a top-up without charging for the old layer", () => {
  expect(estimate(initial("m", true), "m", "area", "en").result).toEqual({
    enough: false,
    topup: "3",
    volume: "600",
    bulk: "0.6",
    bags: "12",
    left: "0",
    bagCost: "72",
    bulkCost: "54",
  })
})
it("orders whole bags but prices exact cubic yards", () => {
  expect(
    estimate(initial("ft", true), "ft", "rectangle", "en").result
  ).toMatchObject({
    bulk: "1",
    volume: "27",
    bags: "14",
    left: "1",
    bagCost: "84",
    bulkCost: "90",
  })
})
it("never orders a negative quantity", () => {
  const plan = { ...initial("m", true), existing: "6" }
  expect(estimate(plan, "m", "area", "en").result).toMatchObject({
    enough: true,
    volume: "0",
    bags: "0",
    left: "0",
    bagCost: "0",
    bulkCost: "0",
  })
})
it("rounds up only when the measured area exceeds the boundary", () => {
  const plan = { ...initial("ft"), area: "1.2", depth: "1", bag: "0.1" }
  expect(estimate(plan, "ft", "area", "en").result?.bags).toBe("1")
  expect(
    estimate({ ...plan, area: "1.20000000001" }, "ft", "area", "en").result
      ?.bags
  ).toBe("2")
})
it("accepts local decimals and distinguishes zero prices from missing prices", () => {
  const plan = { ...initial("m"), area: "０，５", perBulk: "0" }
  expect(estimate(plan, "m", "area", "de").result).toMatchObject({
    volume: "25",
    bulk: "0,025",
    bagCost: undefined,
    bulkCost: "0",
  })
})
it("isolates price errors and ignores inactive measurements", () => {
  const plan = {
    ...initial("ft", true),
    area: "bad",
    perBag: "−1",
    perBulk: "1".repeat(13),
  }
  const r = estimate(plan, "ft", "rectangle", "en")
  expect(r.errors).toEqual({ perBag: "negative", perBulk: "invalid" })
  expect(r.result?.bags).toBe("14")
  expect(
    estimate(
      {
        ...plan,
        depth: "0",
        existing: "-1",
        length: " ".repeat(2) + ".".repeat(50),
      },
      "ft",
      "rectangle",
      "en"
    ).errors
  ).toMatchObject({
    depth: "positive",
    existing: "negative",
    length: "invalid",
  })
})
