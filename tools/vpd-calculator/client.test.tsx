import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate } from "./core/vpd"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const example = { air: "25", humidity: "60", leaf: "23" }
test("uses the same ambient pressure for both deficits and converts both temperatures", () => {
  const c = calculate(example, "°C", "en")
  expect(c.result?.air).toBeCloseTo(1.26711, 5)
  expect(c.result?.actual).toBeCloseTo(1.90067, 5)
  expect(c.result?.difference).toBeCloseTo(0.90877, 5)
  expect(c.converted).toEqual({ air: "77", humidity: "60", leaf: "73.4" })
  const f = calculate(c.converted, "°F", "en")
  expect(f.converted).toEqual(example)
  expect(f.result?.difference).toBeCloseTo(0.90877, 5)
})
test("handles saturation, dry air and a cooler leaf", () => {
  expect(
    calculate({ air: "0", humidity: "0", leaf: "" }, "°C", "en").result?.air
  ).toBe(0.6108)
  const saturated = calculate(
    { air: "140", humidity: "100", leaf: "32" },
    "°F",
    "en"
  )
  expect(saturated.result?.air).toBe(0)
  expect(saturated.result?.difference).toBeLessThan(-19)
})
test("reads localized measurements and excludes invalid or missing readings", () => {
  for (const [lang, air] of [
    ["fr", "25,5"],
    ["ja", "２５．５"],
    ["ar", "٢٥٫٥"],
    ["th", "๒๕.๕"],
    ["hi", "२५.५"],
  ] as const) {
    expect(calculate({ ...example, air }, "°C", lang).result?.air).toBeCloseTo(
      1.305,
      2
    )
  }
  for (const air of ["", "1e1", "61", "1٫2", "-1", "25,1.0"])
    expect(calculate({ ...example, air }, "°C", "en").result).toBeUndefined()
  for (const humidity of ["", "101", "-1"])
    expect(
      calculate({ ...example, humidity }, "°C", "en").result
    ).toBeUndefined()
})
test("clears, restores, changes units and keeps air results without valid leaf readings", () => {
  render(<Calculator lang="en" messages={m} />)
  const [air, rh, leaf] = screen.getAllByRole("textbox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  expect(screen.getByText("0.91 kPa")).toBeTruthy()
  change(leaf!, "")
  expect(screen.getByText(m.hint)).toBeTruthy()
  change(leaf!, "75")
  expect(screen.getByText(m.temperatureError)).toBeTruthy()
  expect(screen.getByText("1.27 kPa")).toBeTruthy()
  change(leaf!, "10")
  expect(screen.getByText(m.condensation)).toBeTruthy()
  change(rh!, "101")
  expect(screen.getByText(m.humidityError)).toBeTruthy()
  change(rh!, "99.99")
  expect(screen.getByText("0.00032 kPa")).toBeTruthy()
  change(screen.getByRole("combobox"), "°F")
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.missing)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(air).toBe(document.activeElement)
  expect(screen.getByDisplayValue("77")).toBeTruthy()
  change(screen.getByRole("combobox"), "°C")
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByDisplayValue("25")).toBeTruthy()
})
