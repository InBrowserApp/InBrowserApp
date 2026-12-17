import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate } from "./core/dew"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const example = { air: "22", humidity: "60", surface: "12" }

test("compares unrounded dew point and converts both readings", () => {
  const value = calculate(example, "°C", "en")
  expect(value.result).toBeCloseTo(13.87965384, 7)
  expect(value.spread).toBeCloseTo(8.12034616, 7)
  expect(value.comparison).toBe("below")
  expect(value.converted).toEqual({
    air: "71.6",
    humidity: "60",
    surface: "53.6",
  })
  const f = calculate(value.converted, "°F", "en")
  expect(f.result).toBeCloseTo(56.9833769, 6)
  expect(f.converted).toEqual(example)
  expect(
    calculate({ ...example, surface: "13.88" }, "°C", "en").comparison
  ).toBe("above")
  expect(calculate({ ...example, surface: "-1" }, "°C", "en").freezing).toBe(
    true
  )
})

test("handles saturated air, cold surfaces, and the limits of the approximation", () => {
  for (const air of ["−40", "0", "60"]) {
    const c = calculate({ air, humidity: "100", surface: air }, "°C", "en")
    expect(c.spread).toBe(0)
    expect(c.comparison).toBe("below")
  }
  expect(
    calculate({ air: "140", humidity: "100", surface: "" }, "°F", "en").result
  ).toBe(140)
  expect(calculate({ ...example, air: "-40" }, "°C", "en").outOfRange).toBe(
    true
  )
  expect(calculate({ ...example, air: "" }, "°C", "en").result).toBeUndefined()
  expect(
    calculate({ ...example, humidity: "" }, "°C", "en").result
  ).toBeUndefined()
})

test("accepts local decimals, rejects ambiguous groups, invalid humidity and unsupported temperatures", () => {
  const local = calculate(
    { air: "20,5", humidity: "60.5", surface: "" },
    "°C",
    "de"
  )
  expect(local.converted.air).toBe("68,9")
  expect(local.comparison).toBeNull()
  for (const humidity of [
    "0",
    "101",
    "-2",
    "1e1",
    "1".repeat(21),
    "2.000",
    "abc",
  ]) {
    expect(
      calculate({ ...example, humidity }, "°C", "de").invalid.humidity
    ).toBe(true)
  }
  expect(
    calculate({ ...example, surface: "61" }, "°C", "en").converted.surface
  ).toBe("141.8")
  const bad = calculate({ ...example, air: "oops", surface: "?" }, "°C", "en")
  expect(bad.converted).toEqual({ ...example, air: "oops", surface: "?" })
  expect(calculate({ ...example, air: "141" }, "°F", "en").invalid.air).toBe(
    true
  )
})

test("changes units, clears, restores, and explains incomplete and invalid readings", () => {
  render(<Calculator messages={m} lang="en" />)
  const [air, rh, surface] = screen.getAllByRole("textbox")
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  expect(screen.getByText("13.88 °C")).toBeTruthy()
  change(screen.getByRole("combobox"), "°F")
  expect(screen.getByText("56.98 °F")).toBeTruthy()
  expect(surface).toHaveProperty("value", "53.6")
  fireEvent.click(screen.getByText(m.clear))
  expect(air).toHaveProperty("value", "")
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(air).toHaveProperty("value", "71.6")
  change(screen.getByRole("combobox"), "°C")
  change(air!, "61")
  change(screen.getByRole("combobox"), "°F")
  expect(air).toHaveProperty("value", "141.8")
  expect(screen.getByText(m.temperatureError)).toBeTruthy()
  expect(screen.queryByText(m.empty)).toBeNull()
  change(screen.getByRole("combobox"), "°C")
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  change(surface!, "")
  expect(screen.getByText(m.hint)).toBeTruthy()
  change(rh!, "101")
  expect(screen.getByText(m.humidityError)).toBeTruthy()
  expect(screen.queryByText("13.88 °C")).toBeNull()
  change(rh!, "60")
  change(air!, "-41")
  expect(screen.getByText(m.temperatureError)).toBeTruthy()
  change(air!, "-40")
  expect(screen.getByText(m.rangeError)).toBeTruthy()
  change(air!, "-10")
  expect(screen.getByText(m.freezing)).toBeTruthy()
})
