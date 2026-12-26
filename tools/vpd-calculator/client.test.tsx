import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate as compute, type Unit } from "./core/vpd"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const example = { air: "25", humidity: "60", leaf: "23" }
function calculate(
  { air, humidity, leaf }: typeof example,
  unit: Unit,
  lang: string
) {
  return compute(
    { air: { text: air, unit }, humidity, leaf: { text: leaf, unit } },
    unit,
    lang
  )
}
test("uses the same ambient pressure for both deficits and converts both temperatures", () => {
  const c = calculate(example, "°C", "en")
  expect(c.result?.air).toBeCloseTo(1.26711, 5)
  expect(c.result?.actual).toBeCloseTo(1.90067, 5)
  expect(c.result?.difference).toBeCloseTo(0.90877, 5)

  const f = calculate({ air: "77", humidity: "60", leaf: "73.4" }, "°F", "en")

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

test("switching units preserves exact readings through edits to other fields", () => {
  render(<Calculator lang="en" messages={m} />)
  const [air, rh, leaf] = screen.getAllByRole("textbox")
  const select = screen.getByRole("combobox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  change(select, "°F")
  change(air!, "80")
  change(leaf!, "20")
  change(select, "°C")
  expect(screen.getByDisplayValue("26.6667")).toBeTruthy()
  expect(screen.getByDisplayValue("-6.6667")).toBeTruthy()
  expect(screen.getByText(m.temperatureError)).toBeTruthy()
  change(rh!, "75")
  change(select, "°F")
  expect(screen.getByDisplayValue("80")).toBeTruthy()
  expect(screen.getByDisplayValue("20")).toBeTruthy()
  change(select, "°C")
  change(leaf!, "23.50")
  change(select, "°F")
  expect(screen.getByDisplayValue("74.3")).toBeTruthy()
  expect(screen.getByDisplayValue("80")).toBeTruthy()
  change(select, "°C")
  expect(screen.getByDisplayValue("23.50")).toBeTruthy()
  change(air!, "oops")
  change(select, "°F")
  expect(screen.getByDisplayValue("oops")).toBeTruthy()
  expect(screen.queryByText(m.missing)).toBeNull()
})
