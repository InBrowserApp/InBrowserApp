import { Decimal } from "decimal.js"
import { expect, it } from "vitest"
import { clock, planSwim, readTime } from "./pace"

it("uses an exact yard and counts one-way lengths", () => {
  const plan = planSwim(400, 25, new Decimal(480), "time")
  expect(plan).toMatchObject({
    time: 48000,
    perLength: 3000,
    lengths: 16,
    pace: 12000,
    m: 12000,
    yd: 10973,
  })
  expect(plan?.splits[3]).toEqual({ mark: 100, ticks: 12000 })
  expect(planSwim(500, "yards", new Decimal("109.728"), "pace")).toMatchObject({
    m: 12000,
    yd: 10973,
    time: 54864,
    lengths: 20,
    perLength: 2743,
  })
})
it("rounds each split independently, including a partial final length", () => {
  const plan = planSwim(175, 50, new Decimal("100"), "time")
  expect(plan?.lengths).toBe(3.5)
  expect(plan?.splits.map((s) => s.ticks)).toEqual([2857, 5714, 8571, 10000])
  expect(planSwim(25, 25, new Decimal("120.02"), "pace")?.time).toBe(3001)
})
it("groups long swims without repeating or omitting the finish", () => {
  const plan = planSwim(10000, 25, new Decimal(105), "pace")
  expect(plan?.splits).toHaveLength(100)
  expect(plan?.splits.at(-1)).toEqual({ mark: 10000, ticks: 1050000 })
  expect(planSwim(1, 50, new Decimal("1e30"), "pace")).toBeNull()
  expect(planSwim(10000, 25, new Decimal("0.01"), "time")).toBeNull()
})
it("reads local fractions and formats hours and hundredths", () => {
  const parse = (seconds: string, lang: string) =>
    readTime({ hours: "", minutes: "", seconds }, lang)?.toNumber()
  expect(parse("１２,５", "de")).toBe(12.5)
  expect(parse("١٢٫٥", "ar")).toBe(12.5)
  for (const n of ["60", "-1", "0", "x"]) expect(parse(n, "en")).toBeUndefined()
  const format = new Intl.NumberFormat("fr", {
    minimumIntegerDigits: 2,
    maximumFractionDigits: 2,
  })
  expect(clock(360001, format)).toBe("1:00:00,01")
  expect(clock(360001, format, "pace")).toBe("60:00,01")
})

it("converts before rounding exact halfway results", () => {
  expect(planSwim(1500, 50, new Decimal("1531.25"), "time")?.yd).toBe(9335)
  expect(planSwim(1650, "yards", new Decimal("1508.835438"), "time")?.m).toBe(
    10001
  )
})
