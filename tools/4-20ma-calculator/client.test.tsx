import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { calculate, example } from "./core/loop"
import m from "./messages/en.json"

afterEach(cleanup)

test("maps live zero, midpoint and all five check points", () => {
  const { table, result } = calculate(example, "current", "en")
  expect(table?.map((p) => [+p.current, +p.value, +p.percent])).toEqual([
    [4, -50, 0],
    [8, 0, 25],
    [12, 50, 50],
    [16, 100, 75],
    [20, 150, 100],
  ])
  expect(result?.value.toString()).toBe("50")
  expect(
    calculate(
      { ...example, reading: "100" },
      "value",
      "en"
    ).result?.current.toString()
  ).toBe("16")
})
test("handles descending spans and localized decimals", () => {
  const input = { ...example, start: "10", end: "0", reading: "８" }
  expect(calculate(input, "current", "en").result?.value.toString()).toBe("7.5")
  const r = calculate({ ...input, reading: "７，５" }, "value", "de")
  expect(r.result?.percent.toString()).toBe("25")
  expect(r.outside).toBe(false)
  expect(
    calculate(
      { ...input, reading: "٢٥" },
      "percent",
      "ar"
    ).result?.current.toString()
  ).toBe("8")
})
test("preserves decimal endpoints and flags extrapolation without clamping", () => {
  const input = { ...example, start: "−0.2", end: "0.1" }
  expect(calculate({ ...input, reading: "0.1" }, "value", "en").outside).toBe(
    false
  )
  const r = calculate({ ...input, reading: "125" }, "percent", "en")
  expect(r.outside).toBe(true)
  expect(r.result?.current.toString()).toBe("24")
  expect(r.result?.value.toString()).toBe("0.175")
  expect(calculate({ ...input, reading: "0" }, "current", "en").outside).toBe(
    true
  )
})
test("clears stale data and leaves the reference usable with no reading", () => {
  const blank = calculate({ ...example, reading: " " }, "current", "en")
  expect(blank.result).toBeUndefined()
  expect(blank.table).toHaveLength(5)
  expect(calculate({ ...example, end: "-50.0" }, "current", "en")).toEqual({
    errors: { end: "equal" },
  })
  expect(calculate({ ...example, start: "" }, "current", "en")).toEqual({
    errors: {},
  })
  expect(
    calculate(
      { ...example, start: "1e3", end: "x", reading: "1".repeat(33) },
      "value",
      "en"
    ).errors
  ).toEqual({ start: "number", end: "number", reading: "number" })
})
test("switches the known quantity and recovers from errors", () => {
  render(<Client lang="en" messages={m} />)
  const change = (element: HTMLElement, value: string) =>
    fireEvent.change(element, { target: { value } })
  change(screen.getByRole("combobox"), "value")
  const value = screen.getByLabelText(m.value)
  expect(value).toHaveProperty("value", "50")
  change(value, "200")
  screen.getByText(m.outside)
  change(screen.getByLabelText(m.end), "-50")
  screen.getByText(m.equal)
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByLabelText(m.current)).toHaveProperty("value", "12")
  screen.getByRole("table", { name: m.table })
})
test("keeps distinct check points on offset ranges and preserves the entry across repeating conversions", () => {
  render(<Client lang="en" messages={m} />)
  const change = (element: HTMLElement, value: string) =>
    fireEvent.change(element, { target: { value } })
  const source = screen.getByRole("combobox")
  change(screen.getByLabelText(m.start), "1000000000000")
  change(screen.getByLabelText(m.end), "1000000000001")
  screen.getByText("1000000000000.25")
  change(source, "value")
  expect(screen.getByLabelText(m.value)).toHaveProperty(
    "value",
    "1000000000000.5"
  )
  change(source, "current")
  expect(screen.getByLabelText(m.current)).toHaveProperty("value", "12")
  change(screen.getByLabelText(m.start), "0")
  change(screen.getByLabelText(m.end), "3")
  change(source, "value")
  change(screen.getByLabelText(m.value), "1.00")
  change(source, "percent")
  change(source, "value")
  expect(screen.getByLabelText(m.value)).toHaveProperty("value", "1.00")
  change(screen.getByLabelText(m.unit), "kg\t/m³")
  screen.getByRole("columnheader", { name: "Process value · kg /m³" })
})
