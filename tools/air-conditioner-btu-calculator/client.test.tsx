import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import AirConditionerBtuCalculator from "./client"
import { calculate, example } from "./core/capacity"
import m from "./messages/en.json"

afterEach(cleanup)
test("applies sunlight to the base only, then adds people and kitchen heat", () => {
  const result = calculate(example, "en").result!
  expect(result.total.toNumber()).toBe(7200)
  expect(result.kw.toFixed(2)).toBe("2.11")
  const kitchen = calculate(
    { ...example, kitchen: true, sun: "shade", people: "4" },
    "en"
  ).result!
  expect(kitchen.total.toNumber()).toBe(10600)
})
test("uses exact area boundaries and rejects values outside the table", () => {
  for (const [area, base] of [
    ["99.99", undefined],
    ["100", 5000],
    ["149.99999999999999", 5000],
    ["150", 6000],
    ["1999.99", 30000],
    ["2000", 34000],
    ["2,500", 34000],
    ["2500.1", undefined],
  ] as const) {
    expect(
      calculate({ ...example, area, unit: "ft²" }, "en").result?.base
    ).toBe(base)
  }
  expect(
    calculate(
      { ...example, area: "13,935456", people: "1", sun: "normal" },
      "de"
    ).result?.total.toNumber()
  ).toBe(6000)
  expect(
    calculate({ ...example, area: "１３．９３５４５５", people: "２" }, "ja")
      .result?.base
  ).toBe(5000)
  expect(
    calculate({ ...example, area: "٢٠", people: "٣" }, "ar").result?.base
  ).toBe(6000)
  expect(calculate({ ...example, people: "๓" }, "th").result?.base).toBe(6000)
})
test("keeps the original area when toggling units, then uses the edited value", () => {
  render(<AirConditionerBtuCalculator lang="en" messages={m} />)
  const field = screen.getByLabelText(m.area)
  const unit = screen.getByLabelText(m.unit)
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const value = () => screen.getByLabelText(m.capacity).textContent
  change(unit, "ft²")
  expect(field).toHaveProperty("value", "215.27820833")
  change(unit, "m²")
  expect(field).toHaveProperty("value", "20")
  change(field, "300")
  expect(screen.getByRole("alert").textContent).toContain(m.range)
  change(unit, "ft²")
  expect(value()).toContain("9,400")
  change(unit, "m²")
  expect(field).toHaveProperty("value", "27.870912")
  fireEvent.click(screen.getByText(m.normal))
  fireEvent.click(screen.getByLabelText(m.kitchen))
  expect(value()).toContain("12,600")
  for (const bad of ["1.5", "-2", "0", "1e8", "abc"]) {
    change(screen.getByLabelText(m.people), bad)
    expect(screen.getByRole("alert").textContent).toBe(m.integer)
    expect(screen.queryByLabelText(m.capacity)).toBeNull()
  }
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(unit, "ft²")
  expect(field).toHaveProperty("value", "")
  fireEvent.click(screen.getByText(m.example))
  expect(value()).toContain("7,200")
})
