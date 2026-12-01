import { expect, test } from "vitest"

import {
  isoWeekCode,
  isoWeekFromDate,
  isoWeekRange,
  isoWeeksInYear,
} from "./iso-week"

test.each([
  ["2027-01-01", "2026-W53", 2026, 53, "2026-12-28", "2027-01-03"],
  ["2027-01-04", "2027-W01", 2027, 1, "2027-01-04", "2027-01-10"],
  ["2018-12-31", "2019-W01", 2019, 1, "2018-12-31", "2019-01-06"],
  ["2020-12-31", "2020-W53", 2020, 53, "2020-12-28", "2021-01-03"],
  ["0001-01-01", "0001-W01", 1, 1, "0001-01-01", "0001-01-07"],
])(
  "finds both directions for %s (%s)",
  (date, code, year, week, start, end) => {
    const result = {
      year,
      week,
      start: new Date(start + "T00:00:00Z"),
      end: new Date(end + "T00:00:00Z"),
    }
    expect(isoWeekFromDate(date)).toEqual(result)
    expect(isoWeekRange(year, week)).toEqual(result)
    expect(isoWeekCode(year, week)).toBe(code)
  }
)

test("keeps the full week when its Sunday is outside the four-digit input range", () => {
  const week = isoWeekFromDate("9999-12-31")
  expect(week?.year).toBe(9999)
  expect(week?.end.toISOString()).toBe("+010000-01-02T00:00:00.000Z")
})

test.each([2020, 2026])("%s has 53 ISO weeks", (year) =>
  expect(isoWeeksInYear(year)).toBe(53)
)
test("2027 has 52 ISO weeks", () => expect(isoWeeksInYear(2027)).toBe(52))

test.each([
  [2027, 53],
  [2026, 54],
  [2026, 0],
  [2026, 1.5],
  [0, 1],
  [10000, 1],
  [1.5, 1],
])("rejects unavailable week %s-W%s", (year, week) =>
  expect(isoWeekRange(year, week)).toBeNull()
)
test.each(["", "2025-02-29", "0000-01-01"])(
  "rejects an invalid date %s",
  (value) => expect(isoWeekFromDate(value)).toBeNull()
)
