import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import { toISODate } from "@workspace/calendar-date"
import BloodPressureLog from "./client"
import m from "./messages/en.json"
import { week } from "./core/week"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
const view = <BloodPressureLog lang="en" messages={m} />
it("starts on the selected day even across leap days and calendar limits", () => {
  expect(week("2024-02-26")?.map(toISODate)).toEqual([
    "2024-02-26",
    "2024-02-27",
    "2024-02-28",
    "2024-02-29",
    "2024-03-01",
    "2024-03-02",
    "2024-03-03",
  ])
  expect(week("1900-02-29")).toBeNull()
  expect(week("9999-12-26")).toBeNull()
  expect(week("9999-12-25")?.map(toISODate).at(-1)).toBe("9999-12-31")
})
it("prints a seven-day log starting today or a blank sheet without losing the date", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 11, 30, 23, 50))
  vi.stubGlobal("print", vi.fn())
  expect(renderToString(view)).not.toContain("<table")
  const { container, unmount } = render(view)
  const dates = () =>
    Array.from(container.querySelectorAll("time"), (t) => t.dateTime)
  expect(dates()[0]).toBe("2026-12-30")
  expect(dates()[6]).toBe("2027-01-05")
  expect(container.querySelectorAll("tbody tr")).toHaveLength(14)
  expect(container.querySelectorAll("tbody td")).toHaveLength(56)
  fireEvent.change(screen.getByLabelText(m.paper), {
    target: { value: "Letter" },
  })
  const blank = screen.getByLabelText(m.blank)
  fireEvent.click(blank)
  expect(dates()).toHaveLength(0)
  const page = document.querySelector(".bp-print")!
  expect(page.getAttribute("data-size")).toBe("Letter")
  expect(page.querySelectorAll("tbody tr")).toHaveLength(14)
  expect(page.querySelector("time")).toBeNull()
  fireEvent.click(screen.getByText(m.print))
  expect(window.print).toHaveBeenCalledTimes(1)
  fireEvent.click(blank)
  expect(dates()[0]).toBe("2026-12-30")
  unmount()
  expect(document.querySelector(".bp-print")).toBeNull()
})
it("removes stale printable dates when a week would cross the supported range", () => {
  render(view)
  const input = screen.getByLabelText(m.start)
  fireEvent.change(input, { target: { value: "9999-12-26" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(document.querySelector(".bp-print")?.textContent).toBe(m.invalid)
  expect(screen.getByRole<HTMLButtonElement>("button").disabled).toBe(true)
  fireEvent.change(input, { target: { value: "2025-03-08" } })
  expect(document.querySelectorAll(".bp-print time")).toHaveLength(7)
  expect(screen.queryByRole("alert")).toBeNull()
})
