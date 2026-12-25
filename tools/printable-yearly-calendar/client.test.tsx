import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calendar from "./client"
import { yearlyCalendar } from "./core/year"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
test("spans a school year with a leap day and the selected first weekday", () => {
  const months = yearlyCalendar("２０２７", 8, 1, "en")!.months
  expect(months).toHaveLength(12)
  expect(months[0]?.title).toBe("September 2027")
  expect(months[11]?.title).toBe("August 2028")
  expect(months[5]?.title).toBe("February 2028")
  expect(months[5]?.weeks.at(-1)?.[1]).toBe("29")
  expect(yearlyCalendar("٢٠٢٧", 8, 0, "en")?.months[5]?.weeks.at(-1)?.[2]).toBe(
    "29"
  )
})
test("handles early years and rejects invalid or unsupported ranges", () => {
  expect(yearlyCalendar("99", 11, 6, "en")?.months[1]?.title).toBe(
    "January 100"
  )
  for (const year of ["", "0", "-3", "9999", "1.5", "abc"])
    expect(yearlyCalendar(year, 0, 1, "en")).toBeNull()
})
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const button = (name: string) => screen.getByRole("button", { name })
test("prints the selected range and returns to the current calendar year", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2027, 6, 1))
  const print = vi.fn()
  vi.stubGlobal("print", print)
  const { container } = render(<Calendar lang="en" messages={m} />)
  const first = () => container.querySelector("caption")?.textContent
  expect(first()).toBe("January 2027")
  edit(m.month, "8")
  fireEvent.click(button(m.next))
  expect(first()).toBe("September 2028")
  fireEvent.click(button(m.previous))
  edit(m.start, "6")
  edit(m.paper, "Letter")
  const sheet = document.querySelector(".yearly-print")!
  expect(sheet.getAttribute("data-size")).toBe("Letter")
  expect(sheet.querySelector("th")?.getAttribute("aria-label")).toBe("Saturday")
  expect(sheet.querySelectorAll("caption")[11]?.textContent).toBe("August 2028")
  fireEvent.click(button(m.print))
  expect(print).toHaveBeenCalledOnce()
  fireEvent.click(button(m.today))
  expect(first()).toBe("January 2027")
})
test("removes stale print content on invalid input and guards navigation", () => {
  render(<Calendar lang="en" messages={m} />)
  edit(m.year, "1")
  expect(button(m.previous)).toHaveProperty("disabled", true)
  edit(m.year, "9998")
  expect(button(m.next)).toHaveProperty("disabled", true)
  edit(m.year, "")
  expect(button(m.print)).toHaveProperty("disabled", true)
  expect(document.querySelector(".yearly-print")).toBeNull()
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  edit(m.year, "2024")
  expect(button(m.print)).toHaveProperty("disabled", false)
})

test("uses the new century's leap rule when the school year crosses January", () => {
  const february = (year: string) =>
    yearlyCalendar(year, 8, 1, "en")!.months[5]!.weeks.flat()
  expect(february("1999")).toContain("29")
  expect(february("2099")).not.toContain("29")
})
