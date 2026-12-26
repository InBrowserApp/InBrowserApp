import { it, expect } from "vitest"
import { clock, convert, distance, duration, plan } from "./pace"
const run = { seconds: 360, unit: "km" } as const
const walk = { seconds: 720, unit: "km" } as const
const course = (s: string) => distance(s, "km", "en")!
it("stops mid-run at the 5K finish", () => {
  expect(plan(course("5"), 240, 60, run, walk, "km")).toEqual({
    finish: 1980,
    average: 396,
    running: 1620,
    walking: 360,
    breaks: 6,
  })
})
it("counts a partial walk and no extra breaks at exact boundaries", () => {
  expect(plan(course("0.7"), 240, 60, run, walk, "km")).toMatchObject({
    finish: 264,
    walking: 24,
    breaks: 1,
  })
  expect(plan(course("0.75"), 240, 60, run, walk, "km").breaks).toBe(1)
  expect(plan(course("1.666"), 180, 60, run, walk, "km").breaks).toBe(2)
  expect(plan(course("0.5"), 180, 60, run, walk, "km").breaks).toBe(0)
  expect(plan(course("0.50001"), 180, 60, run, walk, "km").breaks).toBe(1)
  expect(
    plan(course("1.609344"), 360, 60, { ...run, unit: "mi" }, walk, "mi")
  ).toMatchObject({ average: 360, breaks: 0 })
})
it("rounds only final results and formats long durations", () => {
  expect(convert(run, "mi")).toBe(579)
  expect(clock(3661)).toBe("1:01:01")
  expect(clock(3661, true)).toBe("61:01")
  expect(clock(1)).toBe("0:01")
  expect(
    plan(course("0.25"), 240, 60, { ...run, seconds: 362 }, walk, "km").finish
  ).toBe(91)
})
it("parses localized digits and rejects ambiguous times and out-of-range distances", () => {
  expect(distance("２１，０９７５", "km", "de")?.toNumber()).toBe(21.0975)
  expect(distance("1", "mi", "en")?.toString()).toBe("1.609344")
  for (const s of ["", "0.001", "1610", "no"])
    expect(distance(s, "km", "en")).toBeNull()
  expect(duration("０：３０", "ja")).toBe(30)
  expect(duration("٤:٣٥", "ar")).toBe(275)
  expect(duration("4", "en")).toBe(240)
  for (const s of ["", "00:00", "4:60", "-1", "4.5", "1:2", "100", "१२:३४"])
    expect(duration(s, "en")).toBeNull()
})
it("accepts displayed distances and paces at both unit limits", () => {
  for (const [s, unit] of [
    ["0.01", "km"],
    ["1000", "mi"],
    ["1609.344", "km"],
    ["0.006214", "mi"],
  ] as const) {
    const to = unit === "km" ? "mi" : "km"
    const converted = distance(s, unit, "en")!
      .div(to === "mi" ? 1.609344 : 1)
      .toFixed(6)
    expect(distance(converted, to, "en")).not.toBeNull()
  }
  expect(duration("112:39", "en", "mi")).toBe(6759)
  expect(duration("160:54", "en", "mi")).toBe(9654)
  expect(duration("160:55", "en", "mi")).toBeNull()
})
