import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import cities from "@workspace/ui/time-zone-cities"
import Client from "./client"
import { clock, storageKey } from "./core/world"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.useRealTimers()
  vi.unstubAllGlobals()
  localStorage.clear()
})
function setup() {
  return render(<Client cityNames={cities.en} lang="en" messages={m} />)
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))

test("adds a quarter-hour zone by keyboard, stores canonical identifiers and restores the format", () => {
  localStorage.setItem(
    storageKey,
    JSON.stringify({ zones: ["Unknown/Zone", "UTC", "UTC"], hours: true })
  )
  const view = setup()
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
  click(m.addZone)
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "Kathmandu" } })
  fireEvent.keyDown(search, { key: "Enter" })
  expect(screen.getByText("UTC+05:45")).toBeTruthy()
  fireEvent.click(screen.getByRole("switch"))
  view.unmount()
  setup()
  expect(screen.getByRole("switch").getAttribute("aria-checked")).toBe("false")
  expect(screen.getByText("UTC+05:45")).toBeTruthy()
  click("Remove Kathmandu")
  const remove = screen.getByRole("button", { name: "Remove UTC" })
  expect(document.activeElement).toBe(remove)
  expect(fireEvent.keyDown(remove, { key: "Enter", repeat: true })).toBe(false)
  expect(fireEvent.keyDown(remove, { key: "Enter" })).toBe(true)
  click("Remove UTC")
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: m.addZone })
  )
})

test("updates on the minute across the spring daylight saving gap", () => {
  vi.useFakeTimers()
  vi.setSystemTime(new Date("2026-03-08T06:59:59.900Z"))
  localStorage.setItem(
    storageKey,
    JSON.stringify({ zones: ["America/New_York"], hours: true })
  )
  setup()
  const row = screen.getByRole("listitem")
  expect(row.textContent).toContain("01:59")
  expect(row.textContent).toContain("UTC-05:00")
  act(() => vi.advanceTimersByTime(100))
  expect(row.textContent).toContain("03:00")
  expect(row.textContent).toContain("UTC-04:00")
})

test("shows the actual difference across the date line even when clock faces match", () => {
  const now = new Date("2026-01-01T10:00Z")
  vi.spyOn(now, "getTimezoneOffset").mockReturnValue(600)
  expect(clock(now, "Pacific/Kiritimati", "en", true)).toMatchObject({
    difference: "+24:00",
    time: "00:00",
    date: "Fri, Jan 2, 2026",
  })
  expect(clock(now, "Pacific/Honolulu", "en", true).difference).toBe("")
})

test("keeps the clocks usable when storage is unavailable", () => {
  function blocked() {
    throw Error("disabled")
  }
  vi.stubGlobal("localStorage", { getItem: blocked, setItem: blocked })
  setup()
  const count = screen.getAllByRole("listitem").length
  fireEvent.click(screen.getAllByRole("button", { name: /Remove/ })[0]!)
  expect(screen.getByRole("status").textContent).toBe(m.notSaved)
  expect(screen.getAllByRole("listitem")).toHaveLength(count - 1)
})

test("the default list skips the device time zone", () => {
  setup()
  const local = Intl.DateTimeFormat().resolvedOptions().timeZone
  const rows = screen.getAllByRole("listitem")
  expect(rows.length).toBeGreaterThanOrEqual(3)
  expect(rows.some((row) => row.querySelector("h3")?.title === local)).toBe(
    false
  )
})
