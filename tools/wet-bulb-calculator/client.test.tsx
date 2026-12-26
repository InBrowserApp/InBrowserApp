import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, example, properties } from "./core/wet-bulb"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

// Python PsychroLib 2.5.0, SI CalcPsychrometricsFromRelHum.
test.each([
  [30, 50, 1013.25, 22.00524, 13.3102, 64.21153],
  [30, 50, 850, 21.60329, 15.93203, 70.91502],
  [-10, 70, 980, -10.99934, 1.15676, -7.18847],
  [0, 50, 1013.25, -2.97516, 1.88134, 4.70523],
  [40, 20, 1000, 21.96243, 9.32187, 64.24754],
])("matches reference at %s °C, %s%% and %s hPa", (t, rh, p, wet, w, h) => {
  const result = properties(t, rh, p)
  expect(Math.abs(result.wet - wet)).toBeLessThan(0.001)
  expect(result.ratio).toBeCloseTo(w, 4)
  expect(result.enthalpy).toBeCloseTo(h, 4)
})
test("saturation eliminates cooling throughout the supported range", () => {
  for (const t of [-40, 0, 0.01, 25, 60]) {
    expect(properties(t, 100, 500)).toMatchObject({ wet: t, difference: 0 })
    expect(properties(t, 1, 1100).wet).toBeLessThan(t)
  }
})
test("reads local decimals without interpreting groups as measurements", () => {
  const input = example("fr")
  expect(calculate(input, "°C", "fr").result?.wet).toBeCloseTo(22.005, 2)
  expect(
    calculate({ air: "−10", humidity: "٧٠", pressure: "٩٨٠" }, "°C", "ar")
      .result?.wet
  ).toBeCloseTo(-11, 2)
  for (const pressure of ["1 013", "1e3", "abc", "499", "1101"]) {
    expect(
      calculate({ ...input, pressure }, "°C", "fr").errors.has("pressure")
    ).toBe(true)
  }
})
function setup() {
  render(<Tool lang="en" messages={m} />)
  const fields = screen.getAllByRole("textbox")
  return (index: number, value: string) =>
    fireEvent.change(fields[index]!, { target: { value } })
}
test("converts temperatures, scales differences without an offset and resets", () => {
  const edit = setup()
  screen.getByText("22.0 °C")
  screen.getByText("13.31 g/kg")
  expect(
    screen.getByRole("button", { name: m.reset }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "°F" } })
  screen.getByDisplayValue("86")
  screen.getByText("14.4 °F / 8.0 °C")
  edit(1, "100")
  screen.getByText("86.0 °F")
  screen.getByText("0.0 °F / 0.0 °C")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "°C" } })
  screen.getByDisplayValue("30")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "°F" } })
  edit(0, "140.1")
  screen.getByText(m.airError)
  fireEvent.click(screen.getByRole("button", { name: m.reset }))
  screen.getByDisplayValue("30")
  screen.getByText("22.0 °C")
})
test("clears stale results on empty and invalid readings", () => {
  const edit = setup()
  edit(0, "")
  screen.getByText(m.empty)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  edit(0, "-40")
  edit(1, "1")
  screen.getByText("0.0008 g/kg")
  edit(1, "0")
  screen.getByText(m.humidityError)
  edit(2, "400")
  screen.getByText(m.pressureError)
})
test("prefers the liquid root near freezing and never reverses as humidity rises", () => {
  expect(properties(19, 1, 500).wet).toBeCloseTo(0.2309, 4)
  let last = -100
  for (let i = 10; i <= 1000; i++) {
    const { wet } = properties(10, i / 10, 850)
    expect(wet).toBeGreaterThanOrEqual(last)
    last = wet
  }
})
