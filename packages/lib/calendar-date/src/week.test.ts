import { expect, it } from "vitest"
import { toISODate, weekStarting } from "./index"

it.each([
  ["2026-12-29", "2027-01-04"],
  ["0001-01-01", "0001-01-07"],
  ["9999-12-25", "9999-12-31"],
])("starts on the chosen day %s and includes six more days", (start, end) => {
  const dates = weekStarting(start)?.map(toISODate)
  expect(dates).toHaveLength(7)
  expect(dates?.[0]).toBe(start)
  expect(dates?.[6]).toBe(end)
})

it("includes leap day once and rejects a week that cannot fit", () => {
  expect(weekStarting("2024-02-27")?.map(toISODate)).toEqual([
    "2024-02-27",
    "2024-02-28",
    "2024-02-29",
    "2024-03-01",
    "2024-03-02",
    "2024-03-03",
    "2024-03-04",
  ])
  expect(weekStarting("2025-02-29")).toBeNull()
  expect(weekStarting("9999-12-26")).toBeNull()
})
