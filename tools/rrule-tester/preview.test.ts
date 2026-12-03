import { expect, it } from "vitest"
import { previewRule } from "./preview"

function dates(rule: string, zone = "UTC", start = "") {
  const result = previewRule({ rule, zone, start }, "en")
  if ("error" in result) throw new Error(result.error)
  return result.rows.map((row) => row.value)
}

it("skips short months without consuming COUNT", () => {
  expect(
    dates("RRULE: FREQ=MONTHLY; COUNT=4", "Asia/Shanghai", "2026-01-31T09:00")
  ).toEqual([
    "2026-01-31T09:00:00+08:00",
    "2026-03-31T09:00:00+08:00",
    "2026-05-31T09:00:00+08:00",
    "2026-07-31T09:00:00+08:00",
  ])
})

it("skips nonexistent spring times without shifting later events", () => {
  expect(
    dates(
      "DTSTART;TZID=America/New_York:20260307T023000\r\nRRULE:FREQ=DAILY;\r\n COUNT=3",
      "America/New_York"
    )
  ).toEqual([
    "2026-03-07T02:30:00-05:00",
    "2026-03-09T02:30:00-04:00",
    "2026-03-10T02:30:00-04:00",
  ])
})

it("uses the earlier offset in the repeated fall-back hour", () => {
  expect(
    dates(
      "DTSTART;TZID=America/New_York:20261031T013000\nRRULE:FREQ=DAILY;COUNT=3",
      "America/New_York"
    )
  ).toEqual([
    "2026-10-31T01:30:00-04:00",
    "2026-11-01T01:30:00-04:00",
    "2026-11-02T01:30:00-05:00",
  ])
})

it("expands UTC across a year boundary before displaying in the requested zone", () => {
  const result = previewRule(
    {
      rule: "DTSTART:20261231T230000Z\nRRULE:FREQ=DAILY;UNTIL=20270101T230000Z",
      start: "",
      zone: "Asia/Tokyo",
    },
    "en"
  )
  expect(result).toMatchObject({
    ruleZone: "UTC",
    rows: [
      { value: "2027-01-01T08:00:00+09:00", offset: "+09:00" },
      { value: "2027-01-02T08:00:00+09:00", offset: "+09:00" },
    ],
  })
})

it("preserves date-only events and stops after twenty unbounded occurrences", () => {
  expect(
    dates(
      "DTSTART;VALUE=DATE:20261225\nRRULE:FREQ=WEEKLY;COUNT=3",
      "Pacific/Honolulu"
    )
  ).toEqual(["2026-12-25", "2027-01-01", "2027-01-08"])
  expect(dates("DTSTART:20261231T090000Z\nRRULE:FREQ=DAILY")).toHaveLength(20)
})

it.each(["Pacific/Apia", "No/Zone"])(
  "expands all-day dates without a local time zone (%s)",
  (zone) => {
    expect(
      dates("DTSTART;VALUE=DATE:20111229\nRRULE:FREQ=DAILY;COUNT=3", zone)
    ).toEqual(["2011-12-29", "2011-12-30", "2011-12-31"])
  }
)

it.each([
  [
    "DTSTART;TZID=America/New_York:20260308T023000\nRRULE:FREQ=DAILY",
    "",
    "UTC",
  ],
  ["FREQ=DAILY", "2026-03-08T02:30", "America/New_York"],
])("reports a start in a daylight-saving gap", (rule, start, zone) => {
  expect(previewRule({ rule, start, zone }, "en")).toEqual({
    error: "gapStart",
  })
})

it("reports the search limit for sparse rules", () => {
  expect(
    previewRule(
      {
        rule: "FREQ=YEARLY;BYMONTH=2;BYMONTHDAY=30",
        start: "2026-01-01T09:00",
        zone: "UTC",
      },
      "en"
    )
  ).toEqual({ error: "previewLimit" })
})

it("accepts signed ordinals and date positions", () => {
  expect(
    dates(
      "FREQ=MONTHLY;BYDAY=+1MO,-1FR;BYSETPOS=-1;WKST=SU;COUNT=3",
      "UTC",
      "2026-01-01T09:00"
    )
  ).toEqual([
    "2026-01-30T09:00:00+00:00",
    "2026-02-27T09:00:00+00:00",
    "2026-03-27T09:00:00+00:00",
  ])
})

it.each([
  "FREQ=DAILY;OTHER=1",
  "FREQ=DAILY;FREQ=WEEKLY",
  "FREQ=DAILY;COUNT=0",
  "FREQ=DAILY;INTERVAL=2X",
  "FREQ=DAILY;BYSECOND=60",
  "FREQ=DAILY;BYHOUR=0,24",
  "FREQ=DAILY;BYMONTH=13",
  "FREQ=MONTHLY;BYMONTHDAY=0",
  "FREQ=YEARLY;BYDAY=-54MO",
  "FREQ=MONTHLY;BYDAY=0MO",
  "FREQ=WEEKLY;WKST=NEVER",
])("rejects invalid rule parts in %s", (rule) => {
  expect(
    previewRule({ rule, start: "2026-01-01T09:00", zone: "UTC" }, "en")
  ).toEqual({ error: "invalidRule" })
})

it.each([
  ["FREQ=DAILY", "", "UTC", "missingStart"],
  ["FREQ=DAILY", "2026-12-31T09:00", "No/Zone", "invalidZone"],
  ["FREQ=INVALID", "2026-12-31T09:00", "UTC", "invalidRule"],
  ["RRULE:FREQ=DAILY\nRRULE:FREQ=MONTHLY", "", "UTC", "invalidRule"],
  ["DTSTART:20261231T090000Z\nEXRULE:FREQ=DAILY", "", "UTC", "invalidRule"],
])("returns actionable feedback for %s", (rule, start, zone, error) => {
  expect(previewRule({ rule, start, zone }, "en")).toEqual({ error })
})
