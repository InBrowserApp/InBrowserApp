import { expect, test } from "vitest"

import { calculateShift, getDurationParts } from "./work-hours"

test.each([
  ["", "", "", { status: "empty" }],
  ["09:00", "", "", { status: "missingTime" }],
  ["", "17:00", "", { status: "missingTime" }],
  ["", "", "10", { status: "missingTime" }],
  [
    "09:00",
    "17:30",
    "30",
    { status: "complete", minutes: 480, nextDay: false, breakMinutes: 30 },
  ],
  [
    "22:00",
    "06:00",
    "30",
    { status: "complete", minutes: 450, nextDay: true, breakMinutes: 30 },
  ],
  [
    "23:59",
    "00:00",
    "",
    { status: "complete", minutes: 1, nextDay: true, breakMinutes: 0 },
  ],
  [
    "09:00",
    "09:00",
    "",
    { status: "complete", minutes: 0, nextDay: false, breakMinutes: 0 },
  ],
  [
    "09:00",
    "09:30",
    "30",
    { status: "complete", minutes: 0, nextDay: false, breakMinutes: 30 },
  ],
  ["09:00", "09:30", "31", { status: "breakTooLong" }],
  ["09:00", "09:30", "1.5", { status: "invalidBreak" }],
  ["09:00", "09:30", "abc", { status: "invalidBreak" }],
  ["09:00", "09:30", "-1", { status: "invalidBreak" }],
])(
  "calculates the shift %s–%s with a %s minute break",
  (start, end, breakMinutes, expected) => {
    expect(calculateShift({ start, end, breakMinutes }, "en")).toEqual(expected)
  }
)

test("keeps duration hours above 24 without treating them as a clock time", () => {
  expect(getDurationParts(2_370)).toEqual({ hours: 39, minutes: 30 })
})

test("accepts Arabic-Indic digits for unpaid break minutes", () => {
  expect(
    calculateShift({ start: "09:00", end: "09:30", breakMinutes: "١٥" }, "ar")
  ).toEqual({
    status: "complete",
    minutes: 15,
    nextDay: false,
    breakMinutes: 15,
  })
})
