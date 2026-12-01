import { expect, test } from "vitest"

import { getLunarMonths, gregorianToLunar, lunarToGregorian } from "./calendar"

// Mid-range examples use the HKO Gregorian–Lunar Calendar Conversion Tables.
test.each([
  ["1900-01-31", { year: 1900, month: 1, day: 1 }],
  ["1901-01-01", { year: 1900, month: 11, day: 11 }],
  ["2024-02-09", { year: 2023, month: 12, day: 30 }],
  ["2024-02-10", { year: 2024, month: 1, day: 1 }],
  ["2025-06-25", { year: 2025, month: 6, day: 1 }],
  ["2025-07-25", { year: 2025, month: -6, day: 1 }],
  ["2033-12-22", { year: 2033, month: -11, day: 1 }],
  // The documented near-midnight prediction differs from the HKO table.
  ["2057-09-28", { year: 2057, month: 8, day: 30 }],
  ["2101-01-28", { year: 2100, month: 12, day: 29 }],
])("converts %s both ways", (gregorian, lunar) => {
  expect(gregorianToLunar(gregorian)).toEqual(lunar)
  expect(lunarToGregorian(lunar)).toBe(gregorian)
})

test.each(["", "1900-01-30", "2101-01-29", "2025-02-29", "2025-13-01"])(
  "rejects unavailable or invalid Gregorian date %s",
  (value) => expect(gregorianToLunar(value)).toBeNull()
)

test.each([
  { year: 1899, month: 1, day: 1 },
  { year: 2101, month: 1, day: 1 },
  { year: 2024.5, month: 1, day: 1 },
  { year: 2024, month: -6, day: 1 },
  { year: 2025, month: -6, day: 0 },
  { year: 2025, month: -6, day: 1.5 },
  { year: 2025, month: -6, day: 30 },
])("rejects unavailable or invalid lunar date %j", (value) => {
  expect(lunarToGregorian(value)).toBeNull()
})

test("lists the actual leap month and respective day counts", () => {
  const months = getLunarMonths(2025)
  expect(months).toHaveLength(13)
  expect(months.slice(5, 8)).toEqual([
    { month: 6, days: 30 },
    { month: -6, days: 29 },
    { month: 7, days: 30 },
  ])
  expect(getLunarMonths(2024)).toHaveLength(12)
})
