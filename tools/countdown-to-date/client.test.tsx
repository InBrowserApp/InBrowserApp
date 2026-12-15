import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Countdown from "./client"
import { localTarget, fromHash } from "./core/countdown"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  history.replaceState(null, "", location.pathname)
  vi.useRealTimers()
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
})
function setup() {
  vi.useFakeTimers()
  vi.setSystemTime(new Date(2026, 11, 31, 23, 59, 59, 900))
  render(<Countdown lang="en" messages={m} />)
  return () =>
    Array.from(
      screen.getByRole("timer").querySelectorAll("div>span:first-child"),
      (el) => el.textContent
    )
}
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

test("starts at the next midnight, rounds up partial seconds and stops at zero", () => {
  const digits = setup()
  expect(screen.getByLabelText(m.date)).toHaveProperty("value", "2027-01-01")
  expect(digits()).toEqual(["0", "00", "00", "01"])
  act(() => vi.advanceTimersByTime(100))
  expect(digits()).toEqual(["0", "00", "00", "00"])
  expect(screen.getByRole("status").textContent).toContain(m.complete)
  act(() => vi.advanceTimersByTime(10000))
  expect(digits()).toEqual(["0", "00", "00", "00"])
})
test("resynchronizes after a hidden interval and exits the fullscreen dialog", () => {
  const digits = setup()
  edit(m.date, "2027-01-03")
  edit(m.time, "14:23")
  expect(digits()).toEqual(["2", "14", "23", "01"])
  const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true)
  fireEvent(document, new Event("visibilitychange"))
  act(() => vi.advanceTimersByTime(7200000))
  expect(digits()).toEqual(["2", "14", "23", "01"])
  hidden.mockReturnValue(false)
  fireEvent(document, new Event("visibilitychange"))
  expect(digits()).toEqual(["2", "12", "23", "01"])
  click(m.open)
  const dialog = screen.getByRole("dialog")
  expect(dialog).toHaveProperty("open", true)
  click(m.close)
  expect(dialog).toHaveProperty("open", false)
})
test("shares the instant without query parameters and follows a changed fragment", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  history.replaceState(null, "", "?ref=test#until=2030-07-01T16:00:00.000Z")
  setup()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    location.origin + location.pathname + "#until=2030-07-01T16:00:00.000Z"
  )
  history.replaceState(null, "", "#main")
  fireEvent(window, new Event("hashchange"))
  expect(document.querySelector("time")?.dateTime).toBe(
    "2030-07-01T16:00:00.000Z"
  )
  history.replaceState(null, "", "#until=broken")
  fireEvent(window, new Event("hashchange"))
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit(m.date, "2027-07-01")
  expect(location.hash).toBe("")
  expect(location.search).toBe("?ref=test")
  edit(m.time, "14:25")
  expect(screen.queryByRole("alert")).toBeNull()
  edit(m.time, "")
  expect(screen.getByRole("alert")).toBeTruthy()
})
test("rejects normalized calendar dates and noncanonical instants", () => {
  expect(localTarget("2027-02-29", "10:00")).not.toBeInstanceOf(Date)
  expect(localTarget("", "")).not.toBeInstanceOf(Date)
  for (const iso of [
    "2027-01-01",
    "2030-01-01T05:00:30.000Z",
    "2027-05-04T00:00:00.012Z",
    "-000001-01-01T15:00:00.000Z",
    "+010001-01-01T00:00:00.000Z",
  ])
    expect(fromHash("#until=" + iso)).not.toBeInstanceOf(Date)
})

test("keeps the shared instant and edits the current local time after a zone change", () => {
  vi.stubEnv("TZ", "America/New_York")
  history.replaceState(null, "", "#until=2027-03-15T13:00:00.000Z")
  setup()
  expect(screen.getByLabelText(m.time)).toHaveProperty("value", "09:00")
  vi.stubEnv("TZ", "America/Los_Angeles")
  act(() => vi.advanceTimersByTime(1000))
  expect(screen.getByLabelText(m.time)).toHaveProperty("value", "06:00")
  edit(m.date, "2027-03-16")
  expect(document.querySelector("time")?.dateTime).toBe(
    "2027-03-16T13:00:00.000Z"
  )
})
