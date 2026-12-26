import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { difference, duration } from "./core/difference"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})
test.each([
  ["2000-01-31", "2003-03-02", 3, 1, 2],
  ["2000-02-29", "2001-02-28", 1, 0, 0],
  ["2000-02-29", "2004-02-28", 3, 11, 30],
  ["2001-01-31", "2001-03-31", 0, 2, 0],
  ["2001-01-31", "2001-03-30", 0, 1, 30],
  ["0001-01-01", "9999-12-31", 9998, 11, 30],
  ["2024-03-10", "2024-03-11", 0, 0, 1],
  ["1900-02-28", "1900-03-01", 0, 0, 1],
])("measures %s to %s in either order", (start, end, year, month, day) => {
  const a = new Date(start),
    b = new Date(end)
  expect(difference(a, b)).toEqual({ year, month, day })
  expect(difference(b, a)).toEqual({ year, month, day })
})
test("omits zero units but shows zero days for a shared birthday", () => {
  const date = new Date("2000-06-12")
  expect(duration(date, date, "en")).toBe("0\u00a0days")
  expect(duration(date, new Date("2001-06-12"), "en")).toBe("1\u00a0year")
})
function setup() {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2025, 1, 27, 23, 59, 35))
  render(<Calculator lang="en" messages={m} />)
  const first = screen.getByLabelText(m.first),
    second = screen.getByLabelText(m.second)
  const enter = (a: string, b: string) => {
    fireEvent.change(first, { target: { value: a } })
    fireEvent.change(second, { target: { value: b } })
  }
  return { first, second, enter }
}
test("identifies the older person, copies only the gap and clears both dates", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { enter, first } = setup()
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  screen.getByText(m.firstOlder)
  screen.getByText("1,126")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    "The first person is older\nAge difference · 3 years, 1 month, 2 days\nTotal days apart · 1,126"
  )
  enter("2003-03-02", "2000-01-31")
  screen.getByText(m.secondOlder)
  enter("2000-01-31", "2000-01-31")
  screen.getByText(m.same)
  click(m.clear)
  expect(document.activeElement).toBe(first)
  screen.getByText(m.empty)
})
test("rechecks the local date over midnight and on focus", () => {
  const { enter, first } = setup()
  enter("2000-02-29", "2025-02-28")
  screen.getByText(m.future)
  expect(
    (screen.getByRole("button", { name: m.copy }) as HTMLButtonElement).disabled
  ).toBe(true)
  act(() => vi.advanceTimersByTime(60000))
  screen.getByText("0 days")
  expect(screen.getAllByText("25 years")).toHaveLength(2)
  vi.setSystemTime(new Date(2025, 2, 1))
  fireEvent.focus(window)
  screen.getByText("1 day")
  enter("2025-04-12", "2025-03-01")
  expect(first.getAttribute("aria-invalid")).toBe("true")
  expect(screen.queryByText(m.empty)).toBeNull()
})

test("distinguishes an incomplete native date from a blank field on blur", () => {
  const { first, second } = setup()
  fireEvent.blur(first)
  screen.getByText(m.example)
  Object.defineProperty(second, "validity", { value: { badInput: true } })
  fireEvent.blur(second)
  screen.getByText(m.invalid)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.queryByText(m.invalid)).toBeNull()
  screen.getByText(m.example)
})
