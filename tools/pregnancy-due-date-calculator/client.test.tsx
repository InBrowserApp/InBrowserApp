import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { estimate } from "./core/estimate"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

test("adds calendar days across leap days and year boundaries", () => {
  const today = new Date("2026-02-15")
  expect(estimate("2024-02-29", 28, today)).toEqual({
    due: new Date("2024-12-05"),
    age: null,
  })
  expect(estimate("2025-12-01", 28, today)?.due).toEqual(new Date("2026-09-07"))
  expect(estimate("2026-01-01", 28, today)).toEqual({
    due: new Date("2026-10-08"),
    age: { weeks: 6, days: 3 },
  })
})

test("adjusts age and due date in opposite directions", () => {
  const day = new Date("2026-02-15")
  expect(estimate("2026-01-01", 30, day)).toEqual({
    due: new Date("2026-10-10"),
    age: { weeks: 6, days: 1 },
  })
  expect(estimate("2026-01-01", 21, day)).toEqual({
    due: new Date("2026-10-01"),
    age: { weeks: 7, days: 3 },
  })
  expect(estimate("2026-02-15", 35, day)?.age).toBeNull()
  expect(estimate("2026-02-15", 28, day)?.age).toEqual({ weeks: 0, days: 0 })
})
test("includes the due date and up to 42 weeks", () => {
  const at = (day: string) => estimate("2026-01-01", 28, new Date(day))?.age
  expect(at("2026-10-08")).toEqual({ weeks: 40, days: 0 })
  expect(at("2026-10-22")).toEqual({ weeks: 42, days: 0 })
  expect(at("2026-10-23")).toBeNull()
})
test("rejects malformed, future or out-of-range dates", () => {
  for (const period of ["", "2026-02-29", "2026-03-02"])
    expect(estimate(period, 28, new Date("2026-03-01"))).toBeNull()
  expect(estimate("9999-12-31", 28, new Date("9999-12-31"))).toBeNull()
})
test("starts blank, recovers from a future date, copies only the ISO date and clears", () => {
  vi.useFakeTimers({ toFake: ["Date"] })
  vi.setSystemTime(new Date(2026, 1, 15, 0, 15))
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const input = screen.getByLabelText(m.period)
  const cycle = screen.getByRole("combobox")
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(input, { target: { value: "2026-02-16" } })
  expect(screen.getByText(m.error)).toBeTruthy()
  fireEvent.change(input, { target: { value: "2026-01-01" } })
  expect(screen.getByText("October 8, 2026")).toBeTruthy()
  fireEvent.change(cycle, { target: { value: "30" } })
  expect(screen.getByText("October 10, 2026")).toBeTruthy()
  expect(screen.getAllByRole("definition").map((el) => el.textContent)).toEqual(
    ["6", "1"]
  )
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith("2026-10-10")
  fireEvent.click(screen.getByText(m.clear))
  expect(input).toHaveProperty("value", "")
  expect(cycle).toHaveProperty("value", "28")
  expect(screen.queryByText(m.age)).toBeNull()
})

test("distinguishes invalid keyboard entry from an empty native date", () => {
  render(<Tool lang="en" messages={m} />)
  const input = screen.getByLabelText(m.period)
  const validity = { badInput: true }
  Object.defineProperty(input, "validity", { value: validity })
  fireEvent.blur(input)
  expect(screen.getByText(m.error)).toBeTruthy()
  validity.badInput = false
  fireEvent.blur(input)
  expect(screen.getByText(m.empty)).toBeTruthy()
})
