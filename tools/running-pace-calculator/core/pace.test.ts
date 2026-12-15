import { Decimal } from "decimal.js"
import { expect, test } from "vitest"
import { calculatePlan, clock, readNumber, readTime } from "./pace"
import type { Unit, Source } from "./pace"

function plan(
  distance: number,
  seconds: number,
  source: Source = "time",
  unit: Unit = "km",
  basis: Unit = unit
) {
  return calculatePlan(
    new Decimal(distance),
    unit,
    new Decimal(seconds),
    source,
    basis
  )!
}

test("a 25-minute 5K includes the last partial mile", () => {
  expect(plan(5, 1500)).toMatchObject({ time: 1500, km: 300, mi: 483 })
  expect(plan(5, 1500).splits[2]).toEqual({ distance: 3, seconds: 900 })
  const miles = plan(5, 1500, "time", "km", "mi")
  expect(miles.splits.map((row) => row.seconds)).toEqual([483, 966, 1448, 1500])
  expect(miles.splits.at(-1)?.distance).toBeCloseTo(3.10685596)
})

test("calculates from either pace without accumulating rounded seconds", () => {
  expect(plan(10, 300, "km").time).toBe(3000)
  expect(plan(10, 480, "mi", "mi").time).toBe(4800)
  expect(plan(21.0975, 300, "km").time).toBe(6329)
  expect(plan(42.195, 14400).splits.at(-1)).toEqual({
    distance: 42.195,
    seconds: 14400,
  })
  expect(plan(42.195, 14400).splits[39]?.seconds).toBe(13651)
  expect(plan(2, 601).km).toBe(301)
  expect(plan(1.609344, 480, "time", "km", "mi").splits).toEqual([
    { distance: 1, seconds: 480 },
  ])
})

test("keeps long courses bounded and short runs a single finish", () => {
  expect(plan(4.971, 360, "km", "mi", "km").splits).toHaveLength(8)
  expect(plan(100.000001, 300, "km").splits).toHaveLength(100)
  expect(plan(250, 300, "km").splits.length).toBeLessThanOrEqual(100)
  expect(plan(0.4, 70).splits).toEqual([{ distance: 0.4, seconds: 70 }])
  expect(plan(1e-25, 300)).toBeNull()
  expect(plan(1e15, 300, "km")).toBeNull()
})

test("displays total minutes for pace and hours in elapsed time", () => {
  expect(clock(483, "pace")).toBe("8:03")
  expect(clock(3659, "pace")).toBe("60:59")
  expect(clock(3659)).toBe("1:00:59")
  expect(clock(3600)).toBe("1:00:00")
  expect(clock(59)).toBe("0:59")
})

test("reads local distance and partial time inputs in whole units", () => {
  expect(readNumber("٢١.٠٩٧٥", "ar")?.toNumber()).toBe(21.0975)
  expect(readNumber("٢١٫٠٩٧٥", "ar")?.toNumber()).toBe(21.0975)
  expect(readNumber("２１，０９７５", "de")?.toString()).toBe("21.0975")
  expect(
    readTime({ hours: "", minutes: "٩٠", seconds: "٢" }, "ar")?.toNumber()
  ).toBe(5402)
})

test.each([
  ["0", "0", "0"],
  ["-1", "2", "3"],
  ["x", "2", "3"],
  ["1", "y", "3"],
  ["1", "2", "x"],
  ["0", "1", "60"],
  ["0", "1.5", "00"],
])("rejects %s:%s:%s as elapsed time", (hours, minutes, seconds) => {
  expect(readTime({ hours, minutes, seconds }, "en")).toBeNull()
})
