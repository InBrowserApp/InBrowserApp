import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate } from "./core/wind"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("matches NWS chart readings and equivalent wind speeds", () => {
  expect(calculate("0", "15", "°F", "mph", "en").result).toBeCloseTo(-19.398, 3)
  const example = calculate("−10", "20", "°C", "km/h", "en")
  expect(example.result).toBeCloseTo(-17.836, 3)
  expect(example.spread).toBeCloseTo(7.836, 3)
  for (const unit of ["mph", "m/s", "kn"] as const) {
    for (const speed of ["5", "20", "100"]) {
      const c = calculate("-40", speed, "°C", "km/h", "de")
      expect(
        calculate("-40", c.convertSpeed(unit), "°C", unit, "de").result
      ).toBeCloseTo(c.result!, 5)
    }
  }
})
test("handles decimal separators, empty and unsupported readings", () => {
  for (const speed of [
    "",
    "4.9",
    "100.1",
    "2e1",
    "2.000",
    "1".repeat(21),
    "x",
  ]) {
    const c = calculate("-10,5", speed, "°C", "km/h", "de")
    expect(c.result).toBeUndefined()
    expect(c.converted).toBe("13,1")
    expect(c.invalid.speed).toBe(Boolean(speed))
  }
  for (const air of ["", "-40.1", "50.01", "x"])
    expect(calculate(air, "10.5", "°F", "mph", "en").result).toBeUndefined()
  expect(calculate("50", "20.5", "°F", "mph", "de").result).toBeDefined()
})
test("switches units, retains typed wind speed and restores an example in selected units", () => {
  render(<Calculator lang="en" messages={m} />)
  const [air, speed] = screen.getAllByRole("textbox")
  const [temp, wind] = screen.getAllByRole("combobox")
  function change(el: HTMLElement, value: string) {
    fireEvent.change(el, { target: { value } })
  }
  function click(name: string) {
    fireEvent.click(screen.getByRole("button", { name }))
  }
  change(wind!, "kn")
  change(temp!, "°F")
  click(m.example)
  expect((air as HTMLInputElement).value).toBe("14")
  change(wind!, "mph")
  change(air!, "0")
  change(speed!, "15")
  screen.getByText("-19.4 °F")
  change(wind!, "m/s")
  change(wind!, "mph")
  expect((speed as HTMLInputElement).value).toBe("15")
  change(speed!, "0")
  screen.getByText(/3.106856–62.137119 mph/)
  change(air!, "51")
  screen.getByText(m.temperatureError)
  change(wind!, "kn")
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  change(temp!, "°C")
  screen.getByText("-17.8 °C")
})

test("rounds tiny negative results to zero without a minus sign", () => {
  render(<Calculator lang="en" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  fireEvent.change(screen.getAllByRole("textbox")[0]!, {
    target: { value: "4.13" },
  })
  screen.getByText("0.0 °C")
})

test("preserves the original Fahrenheit input across conversions", () => {
  render(<Calculator lang="en" messages={m} />)
  const air = screen.getAllByRole("textbox")[0] as HTMLInputElement
  const unit = screen.getByRole("combobox", { name: m.unit })
  for (const value of ["0", "2", "-40", "50"]) {
    fireEvent.change(unit, { target: { value: "°F" } })
    fireEvent.change(air, { target: { value } })
    fireEvent.change(unit, { target: { value: "°C" } })
    fireEvent.change(unit, { target: { value: "°F" } })
    expect(air.value).toBe(value)
  }
})
test("converted out-of-range readings remain outside displayed limits", () => {
  for (const [air, speed] of [
    ["-40.0000001", "4.99999999"],
    ["10.0000001", "100.0000001"],
  ] as const) {
    const c = calculate(air, speed, "°C", "km/h", "en")
    const next = calculate(
      c.converted,
      c.convertSpeed("mph"),
      "°F",
      "mph",
      "en"
    )
    expect(next.invalid).toEqual({ air: true, speed: true })
  }
})
test("isolates RTL ranges and converts freezing point to zero", () => {
  expect(calculate("32", "15", "°F", "mph", "en").converted).toBe("0")
  render(<Calculator lang="he" messages={m} />)
  fireEvent.change(screen.getAllByRole("textbox")[1]!, {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toContain(
    "\u20665–100 km/h\u2069"
  )
})
