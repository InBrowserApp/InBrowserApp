import { expect, test } from "vitest"
import {
  dateInZone,
  findMeetingStarts,
  meetingEnd,
  readClock,
  type Hours,
} from "./overlap"
import {
  buildZoneOptions,
  zoneSearchKey,
} from "@workspace/ui/lib/time-zone-options"
import cities from "@workspace/ui/time-zone-cities"

function hours(zone: string, start: string, end: string): Hours {
  return { zone, start: readClock(start)!, end: readClock(end)! }
}

function starts(
  date: string,
  duration: number,
  anchor: Hours,
  ...others: Hours[]
) {
  return findMeetingStarts(new Date(`${date}T00:00:00Z`), duration, [
    anchor,
    ...others,
  ]).map((instant) => new Date(instant).toISOString())
}

test("offers quarter-hour slots and exact boundaries at a fractional offset", () => {
  const calendar = starts(
    "2026-11-30",
    15,
    hours("UTC", "09:10", "09:30"),
    hours("Asia/Kathmandu", "14:55", "15:15")
  )
  expect(calendar).toEqual([
    "2026-11-30T09:10:00.000Z",
    "2026-11-30T09:15:00.000Z",
  ])
  expect(
    starts(
      "2026-11-30",
      21,
      hours("UTC", "09:10", "09:30"),
      hours("Asia/Kathmandu", "14:55", "15:15")
    )
  ).toEqual([])
})

test("intersects the hours for multiple people in the same location", () => {
  expect(
    starts(
      "2026-11-30",
      30,
      hours("UTC", "09:00", "10:00"),
      hours("UTC", "09:30", "11:00")
    )
  ).toEqual(["2026-11-30T09:30:00.000Z"])
})

test("uses the first location’s date and allows overnight meetings", () => {
  const result = starts(
    "2026-11-30",
    60,
    hours("America/New_York", "22:30", "01:30"),
    hours("Asia/Tokyo", "12:00", "15:00")
  )
  const start = "2026-12-01T04:45:00.000Z"
  expect(result).toContain(start)
  expect(
    result.every(
      (instant) =>
        dateInZone(Date.parse(instant), "America/New_York") === "2026-11-30"
    )
  ).toBe(true)
  expect(dateInZone(Date.parse(start), "Asia/Tokyo")).toBe("2026-12-01")
  expect(
    dateInZone(meetingEnd(Date.parse(start), 60), "America/New_York")
  ).toBe("2026-12-01")
})

test("counts real minutes across the spring clock change", () => {
  const newYork = hours("America/New_York", "01:30", "03:30")
  const london = hours("Europe/London", "06:00", "08:00")
  expect(starts("2026-03-08", 60, newYork, london)).toEqual([
    "2026-03-08T06:30:00.000Z",
  ])
  expect(starts("2026-03-08", 61, newYork, london)).toEqual([])
})

test("keeps both repeated fall-back starts and excludes gaps in work hours", () => {
  const newYork = hours("America/New_York", "01:00", "02:00")
  const utc = hours("UTC", "05:00", "07:00")
  const result = starts("2026-11-01", 60, newYork, utc)
  expect(result[0]).toBe("2026-11-01T05:00:00.000Z")
  expect(result.at(-1)).toBe("2026-11-01T06:00:00.000Z")
  expect(
    starts("2026-11-01", 31, hours("America/New_York", "01:00", "01:30"), utc)
  ).toEqual([])
})

test("recognizes localized cities, diacritics and modern identifiers on older browsers", () => {
  const options = buildZoneOptions(
    [
      "Asia/Calcutta",
      "Asia/Katmandu",
      "Europe/Kiev",
      "America/Sao_Paulo",
      "Asia/Shanghai",
    ],
    cities["zh-CN"]
  )
  for (const [query, expected] of [
    ["Kolkata", "Asia/Calcutta"],
    ["Kathmandu", "Asia/Katmandu"],
    ["Kyiv", "Europe/Kiev"],
    ["São Paulo", "America/Sao_Paulo"],
    ["上海", "Asia/Shanghai"],
  ]) {
    expect(
      options.find(({ search }) => search.includes(zoneSearchKey(query!)))
        ?.value
    ).toBe(expected)
  }
})
