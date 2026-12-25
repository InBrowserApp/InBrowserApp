import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { estimate } from "./core/periods"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test("counts the first day and crosses leap day and daylight saving changes", () => {
  expect(estimate("2024-01-31", 28, 5, "2024-02-10").ranges).toEqual([
    { from: new Date("2024-02-28"), to: new Date("2024-03-03") },
    { from: new Date("2024-03-27"), to: new Date("2024-03-31") },
    { from: new Date("2024-04-24"), to: new Date("2024-04-28") },
  ])
})

test("rejects incomplete or future dates and invalid lengths", () => {
  for (const start of [null, "2025-02-29", "2026-02-01"])
    expect(estimate(start, 28, 5, "2026-01-31").invalid.start).toBe(true)
  for (const [cycle, duration] of [
    [0, 1],
    [28, 0],
    [28, 28],
    [25.5, 5],
    [28, 4.5],
  ] as const)
    expect(
      estimate("2024-02-29", cycle, duration, "2024-02-29").ranges
    ).toHaveLength(0)
  expect(estimate("9999-10-06", 28, 5, "9999-12-31").overflow).toBe(true)
  expect(estimate("9999-12-31", 28, 5, "9999-12-31").overflow).toBe(true)
})

function setup() {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 0, 10, 23, 45))
  render(<Tool lang="en" messages={m} />)
  return screen.getByLabelText(m.start)
}

test("copies all three localized estimates and resets the form", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const date = setup()
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(date, { target: { value: "2026-01-10" } })
  fireEvent.blur(date)
  fireEvent.click(screen.getByText(m.copy))
  const rows = screen.getAllByRole("listitem").map((item) => item.textContent)
  expect(rows.map((row) => row?.replace(/\s*–\s*/g, "–"))).toEqual([
    "February 7–11, 2026",
    "March 7–11, 2026",
    "April 4–8, 2026",
  ])
  expect(writeText).toHaveBeenCalledWith(rows.join("\n"))
  fireEvent.change(screen.getByLabelText(m.duration), {
    target: { value: "1" },
  })
  expect(screen.getByText("February 7, 2026")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.cycle), { target: { value: "30" } })
  expect(screen.getByText("February 9, 2026")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(date).toHaveProperty("value", "")
  expect(screen.getByLabelText(m.cycle)).toHaveProperty("value", "28")
  expect(screen.getByLabelText(m.duration)).toHaveProperty("value", "5")
  expect(screen.queryByText(m.copy)).toBeNull()
})

test("keeps elapsed estimates and removes stale dates when input becomes invalid", () => {
  const date = setup()
  fireEvent.change(date, { target: { value: "2025-12-12" } })
  expect(screen.getByText(m.past)).toBeTruthy()
  fireEvent.change(date, { target: { value: "2025-12-13" } })
  expect(screen.queryByText(m.past)).toBeNull()
  fireEvent.change(screen.getByLabelText(m.cycle), { target: { value: "4" } })
  expect(screen.getByText(m.lengthError)).toBeTruthy()
  expect(screen.queryByRole("list")).toBeNull()
  fireEvent.change(date, { target: { value: "2026-01-11" } })
  expect(screen.getByText(m.dateError)).toBeTruthy()
  Object.defineProperty(date, "validity", { value: { badInput: true } })
  fireEvent.blur(date)
  expect(screen.getByText(m.dateError)).toBeTruthy()
})

test("identifies invalid fields independently and flags conflicting lengths together", () => {
  const date = setup()
  const period = screen.getByLabelText(m.duration)
  const cycle = screen.getByLabelText(m.cycle)
  fireEvent.change(date, { target: { value: "2026-01-10" } })
  fireEvent.change(cycle, { target: { value: "10000000" } })
  expect(screen.getByText(m.overflow)).toBeTruthy()
  expect(period.getAttribute("aria-invalid")).toBe("false")
  fireEvent.change(cycle, { target: { value: "28" } })
  fireEvent.change(period, { target: { value: "0" } })
  fireEvent.change(date, { target: { value: "2026-01-11" } })
  expect(screen.getByText(m.dateError).id).toBe(
    date.getAttribute("aria-describedby")
  )
  expect(screen.getByText(m.lengthError).id).toBe(
    period.getAttribute("aria-describedby")
  )
  expect(cycle.getAttribute("aria-invalid")).toBe("false")
  fireEvent.change(period, { target: { value: "28" } })
  for (const field of [period, cycle])
    expect(field.getAttribute("aria-invalid")).toBe("true")
})
