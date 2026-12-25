import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, heatIndex, read } from "./core/heat"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("matches published National Weather Service chart examples", () => {
  expect(Math.round(heatIndex(96, 65))).toBe(121)
  expect(Math.round(heatIndex(100, 55))).toBe(124)
})
test("uses the preliminary estimate and applies dry and humid corrections", () => {
  expect(heatIndex(80, 0)).toBeCloseTo(78.85, 5)
  expect(heatIndex(95, 10)).toBeCloseTo(89.4495873, 5)
  expect(heatIndex(85, 90)).toBeCloseTo(101.7808036, 5)
  expect(heatIndex(79, 100)).toBeCloseTo(83.80052814, 5)
})
test("rejects bad readings and distinguishes an extreme result from missing input", () => {
  expect(calculate("25", "-1", "°C", "en").invalid).toEqual({
    air: true,
    humidity: true,
  })
  expect(calculate("112", "101", "°F", "en").invalid).toEqual({
    air: true,
    humidity: true,
  })
  expect(calculate("", "70", "°C", "en")).toEqual({
    air: "",
    invalid: { air: false, humidity: false },
  })
  expect(calculate("32", "", "°C", "en").result).toBeUndefined()
  expect(calculate("44", "100", "°C", "en").extreme).toBe(true)
  expect(calculate("78.8", "0", "°F", "en").result?.diff).toBeLessThan(0)
  expect(calculate("111.2", "10", "°F", "en").result).toBeDefined()
})
test("warns when the displayed index rounds up to 130.0 °F", () => {
  expect(calculate("39.9", "50", "°C", "en").extreme).toBe(true)
  expect(calculate("110", "36", "°F", "en").extreme).toBe(true)
  expect(calculate("110", "35", "°F", "en").result).toBeDefined()
})
test("parses ungrouped local readings", () => {
  for (const [lang, value] of [
    ["ar", "٣٢٫٥"],
    ["de", "32,5"],
    ["de", "32.5"],
    ["ja", "３２．５"],
    ["th", "๓๒.๕"],
  ] as const)
    expect(read(value, lang)).toBe(32.5)
  for (const x of ["1e2", "x", "1".repeat(21), "32.000"])
    expect(read(x, "de")).toBeNaN()
})
test("keeps the temperature when changing units, copies and resets", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const air = screen.getByLabelText(m.air) as HTMLInputElement
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("40.4 °C")).toBeTruthy()
  expect(screen.getByText("+8.4 °C")).toBeTruthy()
  change(m.unit, "°F")
  expect(air.value).toBe("89.6")
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("104.7 °F / 40.4 °C")
  )
  change(m.air, "79.072")
  change(m.humidity, "90.4")
  expect(screen.getByText("83.2 °F")).toBeTruthy()
  change(m.unit, "°C")
  expect(air.value).toBe("26.151111")
  expect(screen.getByText("83.2 °F")).toBeTruthy()
  change(m.unit, "°F")
  expect(air.value).toBe("79.072")
  change(m.air, "100")
  change(m.humidity, "90")
  expect(screen.getByRole("status").textContent).toBe(m.extreme)
  expect(screen.queryByText(m.copy)).toBeNull()
  change(m.humidity, "101")
  expect(screen.getByRole("alert").textContent).toBe(m.humidityError)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(air)
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(air.value).toBe("32")
})
