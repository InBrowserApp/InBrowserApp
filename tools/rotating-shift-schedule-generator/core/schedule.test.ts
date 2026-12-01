import { expect, test } from "vitest"

import { buildSchedule, presets } from "./schedule"

test("starts on the first provided date and truncates the final cycle", () => {
  const schedule = buildSchedule(
    new Date("2027-01-04T00:00:00Z"),
    10,
    presets.fourOnFourOff
  )
  expect(schedule).toHaveLength(10)
  expect(schedule[0]).toEqual({ date: "2027-01-04", shift: "dayShift" })
  expect(schedule[3]).toEqual({ date: "2027-01-07", shift: "dayShift" })
  expect(schedule[4]).toEqual({ date: "2027-01-08", shift: "off" })
  expect(schedule[7]).toEqual({ date: "2027-01-11", shift: "off" })
  expect(schedule[9]).toEqual({ date: "2027-01-13", shift: "dayShift" })
})

test("counts leap day and keeps evening and night shifts attached to their start dates", () => {
  const start = new Date("2024-02-28T00:00:00Z")
  expect(
    buildSchedule(start, 5, [
      { shift: "eveningShift", days: 2 },
      { shift: "nightShift", days: 1 },
      { shift: "off", days: 1 },
    ])
  ).toEqual([
    { date: "2024-02-28", shift: "eveningShift" },
    { date: "2024-02-29", shift: "eveningShift" },
    { date: "2024-03-01", shift: "nightShift" },
    { date: "2024-03-02", shift: "off" },
    { date: "2024-03-03", shift: "eveningShift" },
  ])
  expect(start.toISOString()).toBe("2024-02-28T00:00:00.000Z")
})

test("the 2-2-3 preset reverses workdays in week two and repeats in week three", () => {
  const schedule = buildSchedule(
    new Date("2027-01-04T00:00:00Z"),
    15,
    presets.twoTwoThree
  )
  expect(
    schedule.map(({ shift }) => (shift === "off" ? "O" : "D")).join("")
  ).toBe("DDOODDDOODDOOOD")
})
