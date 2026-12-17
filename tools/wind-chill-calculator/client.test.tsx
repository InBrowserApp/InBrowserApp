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
  screen.getByText(m.speedError)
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
