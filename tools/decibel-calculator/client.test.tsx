import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Tool from "./client"
import { read, calculate } from "./core/levels"
import m from "./messages/en.json"
afterEach(cleanup)

function result(levels: number[], subtract = false) {
  const r = calculate(levels, subtract)
  if (!r || r === "order") throw Error()
  return r
}
test("combines independent sources, preserving tiny increases", () => {
  expect(result([60, 60]).level).toBeCloseTo(63.01029995664, 10)
  expect(result([60, 70]).difference).toBeCloseTo(0.41392685158, 10)
  expect(result(Array(10).fill(-10)).level).toBeCloseTo(0, 10)
  expect(result([300, -200]).difference).toBeGreaterThan(0)
  expect(calculate([null, 10], false)).toBeNull()
  expect(calculate([0, NaN], false)).toBeNull()
})
test("subtracts in the energy domain", () => {
  expect(result([65, 60], true).level).toBeCloseTo(63.349114614, 8)
  expect(result([result([10, 12]).level, 12], true).level).toBeCloseTo(10, 10)
  expect(Number.isFinite(result([1e-16, 0], true).level)).toBe(true)
  expect(calculate([60, 60], true)).toBe("order")
  expect(calculate([60, 70], true)).toBe("order")
})
test("accepts localized decimals and rejects ambiguous grouping or unsupported values", () => {
  expect(read(" ", "en")).toBeNull()
  expect(read("−1,5", "de")).toBe(-1.5)
  expect(read("١٢٫٥", "ar")).toBe(12.5)
  expect(read("12.5", "de")).toBe(12.5)
  expect(read("1.000", "de")).toBeNaN()
  for (const text of ["1".repeat(21), "1e1", "-201", "301", "x", "1,000"])
    expect(read(text, "en")).toBeNaN()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (i: number, value: string) =>
  fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
test("adds and removes rows, clears and restores the example", () => {
  render(<Tool messages={m} lang="en" />)
  click(m.more)
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[2])
  edit(2, "60")
  expect(screen.getByText("64.77 dB")).toBeTruthy()
  edit(2, "bad")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText("64.77 dB")).toBeNull()
  click("Remove source 2")
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("63.01 dB")).toBeTruthy()
  edit(1, "0")
  expect(screen.getByText("< 0.01 dB")).toBeTruthy()
})
test("keeps readings separate and warns on a small gap", () => {
  render(<Tool messages={m} lang="en" />)
  click(m.subtract)
  expect(screen.getByText("63.35 dB")).toBeTruthy()
  edit(0, "62.999")
  expect(screen.getByText("< 3.00 dB")).toBeTruthy()
  edit(0, "63")
  expect(screen.queryByText(m.close)).toBeNull()
  edit(0, "61")
  expect(screen.getByText(m.close)).toBeTruthy()
  click(m.add)
  expect(screen.getByText("63.01 dB")).toBeTruthy()
  click(m.subtract)
  expect(screen.getByText(m.close)).toBeTruthy()
  edit(1, "62")
  expect(screen.getByText(m.order)).toBeTruthy()
  click(m.clear)
  expect(screen.getByText(m.both)).toBeTruthy()
})

test.each(["ar", "he"])("isolates signed dB values in %s", (lang) => {
  render(<Tool messages={m} lang={lang} />)
  edit(0, "-5")
  edit(1, "-90")
  const reading = screen.getByText(/^-.* dB$/)
  expect(reading.getAttribute("dir")).toBe("ltr")
  expect(screen.getByText(/^< .* dB$/)).toBeTruthy()
})
