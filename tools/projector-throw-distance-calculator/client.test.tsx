import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, convert, example, blank, type Mode } from "./core/projector"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (mode: Mode, patch: Partial<typeof blank> = {}) =>
  calculate({ ...example("en"), ...patch }, mode, "16:9", "m", "en")
test("uses projected width, not diagonal, for fixed and zoom lenses", () => {
  const actual = run("distance").result!
  expect(actual.width[0]).toBeCloseTo(2.2138, 4)
  expect(actual.height[0]).toBeCloseTo(1.24526, 5)
  expect(actual.distance[0]).toBeCloseTo(2.65656, 5)
  expect(actual.distance[1]).toBeCloseTo(3.3207, 4)
  const fixed = run("distance", { max: "" }).result!
  expect(fixed.distance[0]).toEqual(fixed.distance[1])
})
test("reverses zoom endpoints at a fixed throw distance", () => {
  const actual = run("size", { diagonal: "invalid" }).result!
  expect(actual.width).toEqual([2, 2.5])
  expect(actual.height).toEqual([1.125, 1.40625])
  expect(
    run("ratio", {
      min: "-1",
      max: "bad",
      diagonal: String(actual.diagonal[0]),
    }).result?.ratio[0]
  ).toBeCloseTo(1.5, 10)
})
test("rejects invalid ratios and allows incomplete input", () => {
  expect(run("distance", { max: "1" }).errors.max).toBe("order")
  expect(
    run("distance", { max: "0", min: "1e4", diagonal: "abc" }).errors
  ).toEqual({ max: "positive", min: "positive", diagonal: "positive" })
  expect(run("size", { distance: "" }).result).toBeUndefined()
  expect(run("distance", { min: "" }).result).toBeUndefined()
  expect(run("ratio", { distance: "" }).result).toBeUndefined()
  expect(run("size", { distance: "-1" }).errors.distance).toBe("positive")
})
test("converts feet and supports dot or localized ratio decimals", () => {
  expect(convert("10", "m", "de")).toBe("3,048")
  expect(convert("3,048", "ft", "de")).toBe("10")
  expect(convert("", "m", "en")).toBe("")
  const actual = calculate(
    { ...example("de"), min: "1.2", distance: "10" },
    "size",
    "4:3",
    "ft",
    "de"
  ).result!
  expect(actual.width[1]).toBeCloseTo(2.54)
  expect(actual.diagonal[1]).toBeCloseTo(125)
})
test("switches calculations, clears fields and copies dimensions", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Screen diagonal · 100 in")
  )
  change(m.max, "0.8")
  expect(screen.getByRole("alert").textContent).toEqual(m.order)
  change(m.solve, "ratio")
  change(m.aspect, "4:3")
  change(m.unit, "ft")
  change(m.distance, "10")
  expect(screen.getByText("1.5:1")).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.solve, "size")
  click(m.example)
  expect(screen.getByText(/2–2.5 m/)).toBeTruthy()
})
test("isolates measurements in right-to-left summaries", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206816:9\u2069")
  )
})
test("unit switches keep the original measurement until the user edits it", () => {
  render(<Tool lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.solve, "size")
  change(m.distance, "3.50")
  change(m.min, "1.5")
  change(m.max, "")
  for (const unit of ["ft", "m"]) {
    change(m.unit, unit)
    expect(screen.getByText(/1.313 m/)).toBeTruthy()
  }
  expect(screen.getByDisplayValue("3.50")).toBeTruthy()
  change(m.unit, "ft")
  change(m.distance, "10")
  change(m.unit, "m")
  expect(screen.getByDisplayValue("3.048")).toBeTruthy()
  expect(screen.getByText(/2.032 m/)).toBeTruthy()
})
