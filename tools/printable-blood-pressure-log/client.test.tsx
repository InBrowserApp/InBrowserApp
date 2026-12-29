import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { renderToString } from "react-dom/server"
import { afterEach, expect, it, vi } from "vitest"
import BloodPressureLog from "./client"
import m from "./messages/en.json"
import thai from "./messages/th.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
const view = <BloodPressureLog lang="en" messages={m} />
it("prints a seven-day log starting today or a blank sheet without losing the date", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 11, 30, 23, 50))
  vi.stubGlobal("print", vi.fn())
  expect(renderToString(view)).not.toContain("<table")
  const { container, unmount } = render(view)
  const dates = (root: Element = container) =>
    Array.from(root.querySelectorAll("time"), (t) => t.dateTime)
  expect(dates()[0]).toBe("2026-12-30")
  expect(dates()[6]).toBe("2027-01-05")
  const days = container.querySelectorAll("tbody")
  expect(days).toHaveLength(7)
  for (const day of days) {
    expect(
      Array.from(
        day.querySelectorAll('th[scope="row"]'),
        (th) => th.textContent
      )
    ).toEqual([m.morning, m.evening])
    for (const row of day.querySelectorAll("tr")) {
      expect(
        Array.from(row.querySelectorAll("td"), (cell) => cell.textContent)
      ).toEqual(["/", "/", "", ""])
    }
  }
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
  expect(dates(page)).toEqual(dates())
  unmount()
  expect(document.querySelector(".bp-print")).toBeNull()
})
it("removes stale printable dates when a week would cross the supported range", () => {
  render(view)
  const input = screen.getByLabelText(m.start)
  fireEvent.change(input, { target: { value: "9999-12-26" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(document.querySelector(".bp-print")?.textContent).toBe(m.invalid)
  const print = screen.getByRole<HTMLButtonElement>("button")
  expect(print.disabled).toBe(true)

  const blank = screen.getByLabelText(m.blank)
  fireEvent.click(blank)
  expect(print.disabled).toBe(false)
  expect(document.querySelector(".bp-print table")).not.toBeNull()
  fireEvent.click(blank)
  expect(print.disabled).toBe(true)
  expect(document.querySelector(".bp-print table")).toBeNull()

  fireEvent.change(input, { target: { value: "2025-03-08" } })
  expect(document.querySelectorAll(".bp-print time")).toHaveLength(7)
  expect(screen.queryByRole("alert")).toBeNull()
})

it("shows the same Gregorian year change on the Thai preview and printout", () => {
  const { container } = render(<BloodPressureLog lang="th" messages={thai} />)
  fireEvent.change(screen.getByLabelText(thai.start), {
    target: { value: "2026-12-30" },
  })
  for (const root of [container, document.querySelector(".bp-print")!]) {
    expect(root.querySelector(".bp-head")?.textContent).toMatch(/2026.*2027/)
    const dates = root.querySelectorAll("time")
    expect(dates[0]?.textContent).toContain("30/12")
    expect(dates[6]?.textContent).toContain("5/1")
  }
})
