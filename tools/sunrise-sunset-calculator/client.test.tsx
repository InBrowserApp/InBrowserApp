import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { test, afterEach, expect, vi } from "vitest"
import Client from "./client"
import { calculate, coordinate, places, spans, today } from "./core/solar"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("uses real elapsed time on short, long and skipped civil dates", () => {
  const hours = (date: string, zone: string) =>
    spans(date, zone).reduce((n, p) => n + (p.end - p.start) / 3600000, 0)
  expect(hours("2026-03-08", "America/New_York")).toBe(23)
  expect(hours("2026-11-01", "America/New_York")).toBe(25)
  expect(hours("2026-04-05", "Australia/Lord_Howe")).toBe(24.5)
  expect(hours("2011-12-30", "Pacific/Apia")).toBe(0)
  expect(hours("2011-12-29", "Pacific/Apia")).toBe(24)
  for (const date of ["", "2026-02-29", "1999-12-31", "2101-01-01"])
    expect(spans(date, "UTC")).toEqual([])
  expect(today("Asia/Tokyo", new Date("2026-06-30T23:00Z"))).toBe("2026-07-01")
})

test("checks all coordinates and understands decimal signs", () => {
  for (const p of places({})) {
    expect(Math.abs(p.lat)).toBeLessThanOrEqual(90)
    expect(Math.abs(p.lon)).toBeLessThanOrEqual(180)
  }
  expect(coordinate("−٧٤٫٠١", 180)).toBe(-74.01)
  expect(coordinate("40.712800001", 90)).toBe(40.712800001)
  expect(coordinate("４０,７１", 90)).toBe(40.71)
  for (const text of ["", "91", "1e1", "10,2.3"])
    expect(coordinate(text, 90)).toBeNull()
})

test("matches published USNO times within a minute and distinguishes polar day and night", () => {
  const ny = calculate(spans("2026-06-21", "America/New_York"), 40.71, -74.01)
  expect(ny.minutes).toBe(906)
  const start = ny.times.rise[0]! + 500
  expect(
    calculate([{ start, end: start + 60000 }], 40.71, -74.01).times.rise
  ).toEqual([])
  for (const [key, value] of [
    ["rise", "2026-06-21T09:25:00Z"],
    ["set", "2026-06-22T00:31:00Z"],
    ["dawn", "2026-06-21T08:52:00Z"],
    ["dusk", "2026-06-22T01:04:00Z"],
  ] as const) {
    const reference = Date.parse(value)
    expect(Math.abs(ny.times[key][0]! - reference)).toBeLessThan(60000)
  }
  const tromso = (date: string) =>
    calculate(spans(date, "Europe/Oslo"), 69.65, 18.96)
  expect(tromso("2026-06-21")).toMatchObject({ minutes: 1440, polar: "allDay" })
  expect(tromso("2026-12-21")).toMatchObject({ minutes: 0, polar: "allNight" })
  expect(tromso("2026-12-21").times.dawn).toHaveLength(1)
})

test("validates custom settings and resets the date in the selected zone", () => {
  render(<Client cityNames={{}} lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const change = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  fireEvent.click(button(m.custom))
  fireEvent.click(screen.getByRole("button", { name: /^Time zone / }))
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "Tokyo" } })
  fireEvent.keyDown(search, { key: "Enter" })
  screen.getByText("Asia/Tokyo")
  change(m.date, "2026-06-21")
  change(m.lat, "90")
  screen.getByText(m.allDay)
  const latitude = screen.getByLabelText(m.lat)
  fireEvent.focus(latitude)
  change(m.lat, "-")
  expect(screen.queryByText(m.invalidLat)).toBeNull()
  fireEvent.blur(latitude)
  screen.getByText(m.invalidLat)
  change(m.lat, "-90")
  screen.getByText(m.allNight)
  change(m.lat, "")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  change(m.lat, "91")
  screen.getByText(m.invalidLat)
  change(m.lon, "-181")
  screen.getByText(m.invalidLon)
  change(m.lat, "0")
  change(m.lon, "0")
  change(m.date, "")
  screen.getByText(m.invalidDate)
  fireEvent.click(button(m.today))
  fireEvent.click(button(m.city))
  expect(button(m.copy)).toHaveProperty("disabled", false)
})

test("keeps late sunsets on their local date and custom zones independent", () => {
  render(<Client cityNames={{}} lang="en" messages={m} />)
  const choose = (value: string) => {
    fireEvent.click(
      screen.getByRole("button", { name: /^(Reference city|Time zone) .+/ })
    )
    const search = screen.getByRole("searchbox")
    fireEvent.change(search, { target: { value } })
    fireEvent.keyDown(search, { key: "Enter" })
  }
  choose("Nuuk")
  fireEvent.change(screen.getByLabelText(m.date), {
    target: { value: "2026-07-23" },
  })
  expect(document.querySelectorAll("dd")[1]?.textContent).toContain("23:59")
  const mode = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  mode(m.custom)
  choose("UTC")
  mode(m.city)
  choose("Tokyo")
  mode(m.custom)
  screen.getByText("UTC", { selector: "bdi[dir=ltr]" })
  expect(screen.getByLabelText(m.lat)).toHaveProperty("value", "64.18333")
})
