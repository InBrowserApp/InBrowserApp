import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Calculator from "./client"
import { calculate, blank, sample } from "./core/pulse"
import m from "./messages/en.json"
afterEach(cleanup)

test("handles exact thresholds, fractional thresholds and narrow ranges", () => {
  expect(calculate(sample, "estimate", "percent").zones?.[1]).toEqual({
    low: 108,
    high: 125,
    percent: 60,
  })
  expect(calculate(sample, "known", "reserve").zones?.[1]).toEqual({
    low: 132,
    high: 143,
    percent: 60,
  })
  const zones = calculate(
    { ...sample, age: "२५", rest: "٦٥" },
    "estimate",
    "reserve"
  ).zones!
  expect(zones[1]).toEqual({ low: 143, high: 155, percent: 60 })
  expect(zones[4]?.high).toBe(195)
  expect(
    calculate({ ...blank, max: "１８１" }, "known", "percent").zones?.[0]
  ).toEqual({ low: 91, high: 108, percent: 50 })
  expect(calculate({ ...blank, age: "๔๐" }, "estimate", "percent").max).toBe(
    180
  )
})
test("rejects malformed inputs and ignores inactive fields", () => {
  for (const age of ["17", "101", "40.5", "2e1", "-42", "3²"])
    expect(
      calculate({ ...sample, age }, "estimate", "percent").errors.age
    ).toBe("ageError")
  expect(
    calculate({ ...sample, max: "251" }, "known", "percent").errors.max
  ).toBe("maxError")
  expect(
    calculate({ ...sample, rest: "19" }, "known", "reserve").errors.rest
  ).toBe("restError")
  expect(
    calculate({ ...sample, rest: "180" }, "estimate", "reserve").errors.rest
  ).toBe("order")
  expect(
    calculate({ ...sample, rest: "180", max: "invalid" }, "estimate", "percent")
      .zones
  ).toHaveLength(5)
})
test("only fills active fields and hides results until the inputs are valid", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  screen.getByText("108–125 bpm")
  fireEvent.click(screen.getByLabelText(m.reserve))
  screen.getByText(m.empty)
  change(m.rest, "60")
  screen.getByText("132–143 bpm")
  fireEvent.click(screen.getByLabelText(m.known))
  screen.getByText(m.empty)
  change(m.max, "60")
  screen.getByText(m.order)
  change(m.max, "61")
  expect(screen.getAllByText(m.none)).toHaveLength(4)
  screen.getByText("61 bpm")
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.max))
  click(m.example)
  screen.getByText("132–143 bpm")
})
test("waits for complete numbers before reporting range errors", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByLabelText(m.known))
  const field = screen.getByLabelText(m.max)
  fireEvent.focus(field)
  for (const value of ["1", "18", "180", "18"]) {
    fireEvent.change(field, { target: { value } })
    expect(screen.queryByRole("alert")).toBeNull()
  }
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.blur(field)
  screen.getByText(m.maxError)
  expect(
    calculate({ ...sample, max: "59" }, "known", "percent", "max").errors.max
  ).toBe("maxError")
  expect(
    calculate({ ...sample, age: "000" }, "estimate", "percent", "age").errors
      .age
  ).toBe("ageError")
  expect(
    calculate({ ...sample, max: "01" }, "known", "percent", "max").errors.max
  ).toBe("maxError")
})
