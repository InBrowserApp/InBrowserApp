import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import OnlineClock from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function setup(hour: number) {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 31, hour, 59, 59, 900))
  const { container } = render(<OnlineClock lang="en" messages={m} />)
  return () => container.querySelector("time")?.textContent
}
const toggle = (name: string) =>
  fireEvent.click(screen.getByRole("switch", { name }))

test("rolls the local date over at midnight at the next second boundary", () => {
  const time = setup(23)
  expect(time()).toBe("23:59:59")
  act(() => vi.advanceTimersByTime(100))
  expect(time()).toBe("00:00:00")
  expect(screen.getAllByText("Friday, January 1, 2027").length).toBeGreaterThan(
    0
  )
  toggle(m.hours)
  expect(time()).toBe("12:00:00AM")
  toggle(m.date)
  expect(screen.queryByText("Friday, January 1, 2027")).toBeNull()
})

test("updates on minute boundaries and resyncs after the tab resumes", () => {
  const time = setup(11)
  toggle(m.seconds)
  toggle(m.hours)
  expect(time()).toBe("11:59AM")
  act(() => vi.advanceTimersByTime(100))
  expect(time()).toBe("12:00PM")
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true)
  fireEvent(document, new Event("visibilitychange"))
  act(() => vi.advanceTimersByTime(60000))
  expect(time()).toBe("12:00PM")
  hidden.mockReturnValue(false)
  vi.setSystemTime(new Date(2027, 0, 4, 15, 45, 12))
  fireEvent(document, new Event("visibilitychange"))
  expect(time()).toBe("3:45PM")
  toggle(m.seconds)
  expect(time()).toBe("3:45:12PM")
})

test("opens the fallback dialog and exits via its button", () => {
  setup(15)
  fireEvent.click(screen.getByRole("button", { name: m.open }))
  const dialog = screen.getByRole("dialog", { name: m.clock })
  expect(dialog).toHaveProperty("open", true)
  fireEvent.click(screen.getByRole("button", { name: m.close }))
  expect(dialog).toHaveProperty("open", false)
})
