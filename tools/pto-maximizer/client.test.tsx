import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Calculator from "./client"
import { calculate, example, initial, type Input } from "./planner"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function plan(input: Partial<Input> = {}) {
  return calculate({ ...example, ...input }, "en").result!
}

test("uses four leave days to bridge a Monday holiday and two weekends", () => {
  expect(plan()).toEqual({ length: 9, used: 4, starts: [0] })
  expect(plan({ changes: {} }).length).toBe(6)
  expect(
    plan({ changes: { "2027-05-03": false, "2027-05-08": true } }).length
  ).toBe(7)
  expect(plan({ budget: "0" })).toEqual({ length: 3, used: 0, starts: [0] })
})
test("counts both endpoints across a year boundary, leap day and custom workweeks", () => {
  expect(
    plan({ start: "2027-12-31", end: "2028-01-02", week: [0, 1, 2, 3, 4] })
  ).toEqual({ length: 3, used: 1, starts: [0] })
  expect(plan({ start: "2028-02-28", end: "2028-03-01", week: [2] })).toEqual({
    length: 3,
    used: 1,
    starts: [0],
  })
  expect(
    plan({ start: "2028-01-01", end: "2028-12-31", budget: "366" }).length
  ).toBe(366)
  expect(
    plan({ start: "9999-12-31", end: "9999-12-31", week: [5], budget: "0" })
      .starts
  ).toEqual([])
})
test("retains all best dates in order, including zero leave", () => {
  expect(plan({ changes: {}, budget: "0" })).toEqual({
    length: 2,
    used: 0,
    starts: [0, 7, 14, 21, 28],
  })
  expect(
    plan({
      week: [0, 1, 2, 3, 4, 5, 6],
      budget: "2",
      changes: {},
      end: "2027-05-04",
    })
  ).toEqual({ length: 2, used: 2, starts: [0, 1, 2] })
})
test("matches an exhaustive search for each one-week schedule and budget", () => {
  for (let mask = 0; mask < 128; mask++) {
    for (let k = 0; k <= 7; k++) {
      const week = [0, 1, 2, 3, 4, 5, 6].filter((i) => mask & (1 << i))
      const expected = { length: 0, used: 0, starts: [] as number[] }
      for (let start = 0; start < 7; start++) {
        for (let length = 1; length <= 7 - start; length++) {
          const used = week.filter(
            (day) => day >= start && day < start + length
          ).length
          if (used > k) continue
          if (
            length > expected.length ||
            (length === expected.length && used < expected.used)
          )
            Object.assign(expected, { length, used, starts: [] })
          if (expected.length === length && expected.used === used)
            expected.starts.push(start)
        }
      }
      expect(
        plan({
          start: "2027-05-02",
          end: "2027-05-08",
          changes: {},
          budget: String(k),
          week,
        })
      ).toEqual(expected)
    }
  }
})
test("rejects invalid dates, long ranges and partial leave days", () => {
  expect(calculate(initial, "en").dateError).toBe("dateError")
  expect(calculate({ ...example, end: "2027-04-30" }, "en").dateError).toBe(
    "orderError"
  )
  expect(calculate({ ...example, end: "2028-05-01" }, "en").dateError).toBe(
    "rangeError"
  )
  for (const budget of ["", "-1", "1.5", "367", "1e2"])
    expect(calculate({ ...example, budget }, "en").budgetError).toBe(true)
})
test("copies just the selected plan and updates a holiday without dropping the dates", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { container } = render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(container.querySelector("dd")?.textContent).toBe("9")
  expect(container.querySelector("li")?.textContent).toMatch(/May 4.*7.*2027/)
  fireEvent.click(screen.getByRole("button", { name: /May 3, 2027, Day off/ }))
  expect(container.querySelector("dd")?.textContent).toBe("6")
  const dropdown = screen.getByRole<HTMLSelectElement>("combobox")
  fireEvent.change(dropdown, { target: { value: "1" } })
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(dropdown.selectedOptions[0]!.textContent!)
  )
  fireEvent.change(screen.getByLabelText(m.budget), { target: { value: "-1" } })
  expect(screen.getByText(m.budgetError)).toBeDefined()
  expect(container.querySelector("dd")).toBeNull()
})

test("keeps explicit holidays and extra shifts when the workweek changes", () => {
  const { container } = render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  const monday = screen.getByRole("button", { name: "Monday" })
  fireEvent.click(monday)
  fireEvent.click(monday)
  expect(container.querySelector("dd")?.textContent).toBe("9")
  fireEvent.click(monday)
  fireEvent.click(screen.getByRole("button", { name: /May 3, 2027, Day off/ }))
  expect(
    screen.getByRole("button", { name: /May 3, 2027, Workday, Changed/ })
  ).toBeDefined()
  fireEvent.click(monday)
  fireEvent.click(monday)
  expect(
    screen.getByRole("button", { name: /May 3, 2027, Workday, Changed/ })
  ).toBeDefined()
})
