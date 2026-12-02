import { expect, test } from "vitest"
import { readCsvRows } from "@workspace/record-csv"
import { makePlan } from "./core/plan"
import { scheduleCsv, timeFromStart } from "./export"
import m from "./messages/en.json"

const settings = { matchLength: 30, changeover: 5, areas: 1 }

test("exports elapsed minutes, escaped spreadsheet cells, and match references", () => {
  const plan = makePlan(['North, "A"', "Blue", "=SUM(1,2)"], "elimination", {
    ...settings,
    start: null,
  })
  const csv = scheduleCsv(plan, m)
  expect(csv.endsWith("\r\n")).toBe(true)
  expect(readCsvRows(csv)).toEqual([
    [
      "Round",
      "Match",
      "Entrant 1",
      "Entrant 2",
      "Playing area",
      "Minutes from start",
      "Match length (min)",
    ],
    ["1", "1", "Blue", "'=SUM(1,2)", "1", "0", "30"],
    ["2", "2", 'North, "A"', "Winner of match 1", "1", "35", "30"],
  ])
  expect(timeFromStart(1504)).toBe("+25:04")
})

test("exports local start and end timestamps across midnight", () => {
  const plan = makePlan(["Red", "Blue"], "roundRobin", {
    ...settings,
    start: new Date(2026, 11, 2, 23, 45).valueOf(),
  })
  expect(readCsvRows(scheduleCsv(plan, m))).toEqual([
    [
      "Round",
      "Match",
      "Entrant 1",
      "Entrant 2",
      "Playing area",
      "Start",
      "End",
    ],
    ["1", "1", "Red", "Blue", "1", "2026-12-02 23:45", "2026-12-03 00:15"],
  ])
})
