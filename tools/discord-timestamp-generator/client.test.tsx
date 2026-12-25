import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { clockValue, instants, relative } from "./core/time"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test("matches the epoch, non-hour offsets and fractional second truncation", () => {
  expect(instants("1970-01-01T00:00", "UTC")).toEqual([0])
  expect(instants("2026-01-01T05:45:00", "Asia/Kathmandu")).toEqual([
    1767225600000,
  ])
  expect(clockValue(1767225600999, "America/New_York")).toBe(
    "2025-12-31T19:00:00"
  )
  for (const input of [
    "",
    "2025-02-29T12:00",
    "1969-12-31T23:59",
    "2026-01-01T24:00",
    "2026-02-01T10:10:60",
  ])
    expect(instants(input, "UTC")).toBeNull()
})
test("distinguishes missing and repeated times across DST boundaries", () => {
  expect(instants("2025-03-09T02:30", "America/New_York")).toEqual([])
  expect(instants("2025-11-02T01:30", "America/New_York")).toEqual([
    Date.UTC(2025, 10, 2, 5, 30),
    Date.UTC(2025, 10, 2, 6, 30),
  ])
  expect(instants("2025-04-06T01:45", "Australia/Lord_Howe")).toEqual([
    Date.UTC(2025, 3, 5, 14, 45),
    Date.UTC(2025, 3, 5, 15, 15),
  ])
})
test("previews relative times in both directions", () => {
  expect(relative(0, 0, "en")).toBe("now")
  expect(relative(0, 1500, "en")).toBe("2 seconds ago")
  expect(relative(7200000, 0, "en")).toBe("in 2 hours")
  expect(relative(0, 86400000, "en")).toBe("1 day ago")
  expect(relative(Date.UTC(2026, 0, 31), Date.UTC(2026, 0, 1), "en")).toBe(
    "in 1 month"
  )
  expect(
    relative(Date.UTC(2026, 2, 3, 0, 30), Date.UTC(2026, 2, 1, 23, 30), "en")
  ).toBe("in 1 day")
})
test("copies exact Discord syntax for every style and clears stale tags", () => {
  vi.useFakeTimers()
  vi.setSystemTime(1767225600123)
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} cityNames={{}} />)
  for (const [style, label] of Object.entries(m.styles)) {
    const tag = "<t:1767225600:" + style + ">"
    fireEvent.click(
      screen.getByRole("button", { name: m.copy + " " + m.tag + " · " + label })
    )
    expect(writeText).toHaveBeenLastCalledWith(tag)
  }
  fireEvent.change(screen.getByLabelText(m.when), { target: { value: "" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByRole("list")).toBeNull()
  fireEvent.click(screen.getByText(m.now))
  expect(screen.getByText("<t:1767225600:R>")).toBeTruthy()
})
