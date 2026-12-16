import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calendar from "./client"
import { calendar, names } from "./core/month"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const button = (name: string) => screen.getByRole("button", { name })
test("aligns partial weeks, leap days and years below 100", () => {
  expect(calendar(2021, 1, 1, "en").weeks).toHaveLength(4)
  expect(calendar(2025, 7, 1, "en").weeks).toHaveLength(5)
  expect(calendar(2025, 7, 0, "en").weeks).toHaveLength(6)
  expect(calendar(1, 0, 1, "en").weeks[0]?.[0]).toBe("1")
  expect(calendar(1900, 1, 0, "en").weeks.flat()).not.toContain("29")
  expect(calendar(2000, 1, 6, "en").weeks.flat()).toContain("29")
  expect(calendar(2024, 1, 0, "th").title).toContain("2024")
  expect(new Set(names("ar").weekdays.map((day) => day.short)).size).toBe(7)
})
test("navigates local months, changes first weekday and prints only the selected calendar", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2025, 11, 31, 23, 50))
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<Calendar lang="en" messages={m} />)
  const caption = () => container.querySelector("caption")?.textContent
  expect(caption()).toBe("December 2025")
  fireEvent.click(button(m.next))
  expect(caption()).toBe("January 2026")
  fireEvent.click(button(m.previous))
  expect(caption()).toBe("December 2025")
  edit(m.month, "1")
  edit(m.year, "٢٠٢٤")
  edit(m.start, "6")
  edit(m.paper, "Letter")
  expect(container.querySelector("th")?.getAttribute("aria-label")).toBe(
    "Saturday"
  )
  const report = document.querySelector(".monthly-print")!
  expect(report.getAttribute("data-size")).toBe("Letter")
  expect(report.querySelector("caption")?.textContent).toBe("February 2024")
  fireEvent.click(button(m.print))
  expect(print).toHaveBeenCalledOnce()
  fireEvent.click(button(m.today))
  expect(caption()).toBe("December 2025")
})
test("prevents navigation beyond the supported years and disables invalid printing", () => {
  render(<Calendar lang="en" messages={m} />)
  edit(m.month, "0")
  edit(m.year, "1")
  expect(button(m.previous)).toHaveProperty("disabled", true)
  edit(m.month, "11")
  edit(m.year, "9999")
  expect(button(m.next)).toHaveProperty("disabled", true)
  edit(m.year, "10000")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(button(m.print)).toHaveProperty("disabled", true)
  expect(document.querySelector(".monthly-print")).toBeNull()
})
