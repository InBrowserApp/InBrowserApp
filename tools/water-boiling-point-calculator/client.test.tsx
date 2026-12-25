import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, type Unit } from "./core/boiling"
import m from "./messages/en.json"
import Tool from "./client"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (v: string, u: Unit = "m", lang = "en") =>
  calculate(v, u, lang).result
test("agrees with IF97 steam temperatures and standard atmosphere examples", () => {
  expect(run("0")?.pressure).toBe(101.325)
  expect(run("0")?.celsius).toBeCloseTo(99.9743, 3)
  expect(run("-500")?.delta).toBeGreaterThan(0)
  expect(run("10000")?.celsius).toBeCloseTo(66.217, 2)
  expect(run("10", "kPa")?.celsius).toBeCloseTo(45.808, 2)
  expect(run("120", "kPa")?.celsius).toBeCloseTo(104.78, 2)
  expect(run("5280", "ft")?.fahrenheit).toBeCloseTo(202.313, 2)
})
test("reads local pressure units, signs and localized decimals", () => {
  expect(run("760", "mmHg")?.celsius).toBeCloseTo(99.9743, 3)
  expect(run("29.92", "inHg")?.celsius).toBeCloseTo(99.973, 3)
  expect(run("1013,25", "hPa", "de")?.delta).toBeCloseTo(0, 8)
  expect(run("−２００")?.delta).toBeGreaterThan(0)
  expect(run("๒๐๐๐", "m", "th")).toEqual(run("٢٠٠٠", "m", "ar"))
  expect(run("2e3")).toBeUndefined()
  expect(run("xx")).toBeUndefined()
  expect(run("1".repeat(33))).toBeUndefined()
  expect(run("-501")).toBeUndefined()
  expect(run("10001")).toBeUndefined()
  expect(run("1201", "hPa")).toBeUndefined()
  expect(run("0", "kPa")).toBeUndefined()
})
test("converts units, remembers each input and copies the estimate", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (value: string) =>
    fireEvent.change(screen.getByRole("textbox"), { target: { value } })
  const unit = (value: string) =>
    fireEvent.change(screen.getByRole("combobox"), { target: { value } })
  screen.getByText("93.3 °C / 200.0 °F")
  screen.getByText("-6.7 °C / -12.0 °F")
  unit("ft")
  screen.getByDisplayValue("6561.67979")
  change("0")
  screen.getByText("100.0 °C / 212.0 °F")
  click(m.pressure)
  change("27.6730")
  screen.getByText("67.3 °C / 153.1 °F")
  unit("inHg")
  screen.getByDisplayValue("8.171831")
  screen.getByText("67.3 °C / 153.1 °F")
  unit("kPa")
  screen.getByDisplayValue("27.6730")
  change("760")
  expect(screen.getByRole("alert").textContent).toContain("10 – 120 kPa")
  expect(screen.queryByRole("status")).toBeNull()
  unit("mmHg")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("760 mmHg"))
  click(m.clear)
  screen.getByText(m.empty)
  expect(document.activeElement).toBe(screen.getByLabelText(m.local))
  click(m.example)
  screen.getByText("96.7 °C / 206.0 °F")
  click(m.altitude)
  screen.getByDisplayValue("0")
  unit("m")
  change("-300")
  screen.getByText(/\+1\.0 °C/)
})
test("isolates RTL values on the clipboard", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20662000 m\u2069")
  )
})
