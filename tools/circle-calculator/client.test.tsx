import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate } from "./core/circle"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test.each([
  ["radius", "2,5", "de"],
  ["diameter", "٥", "ar"],
  ["circumference", "15.707963267949", "en"],
  ["area", "19.634954084936", "en"],
] as const)("solves from %s", (field, value, lang) => {
  const result = calculate(field, value, lang)!
  expect(result.radius.toNumber()).toBeCloseTo(2.5, 11)
  expect(result.diameter.toNumber()).toBeCloseTo(5, 11)
  expect(result.circumference.toNumber()).toBeCloseTo(5 * Math.PI, 11)
  expect(result.area.toNumber()).toBeCloseTo(6.25 * Math.PI, 10)
})

test("rejects non-positive, malformed and out-of-scope inputs", () => {
  for (const value of [
    "",
    "0",
    "-3",
    "x",
    "1,000",
    "1e6",
    "12345678901234567",
  ]) {
    expect(calculate("diameter", value, "en")).toBeNull()
  }
})

test("switches the known measurement and square units, copying only current results", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("5026.54824574 cm²")).toBeTruthy()
  edit(m.known, "radius")
  expect(screen.getByText("160 cm")).toBeTruthy()
  edit(m.known, "circumference")
  expect(screen.getByText("r = C / (2π)")).toBeTruthy()
  edit(m.known, "area")
  edit(m.unit, "ft")
  expect(screen.getByText("80 ft²")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Area: 80 ft²")
  )
  edit("Area (A)", "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText("80 ft²")).toBeNull()
  click(m.clear)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  expect(document.activeElement).toBe(screen.getByRole("textbox"))
  click(m.example)
  edit(m.unit, "")
  edit("Diameter (d)", "0.00000000000001")
  expect(screen.getByText("5E-15")).toBeTruthy()
  edit("Diameter (d)", "2000000000000000")
  expect(screen.getByText("1E15")).toBeTruthy()
})

test.each(["area", "circumference"] as const)(
  "rounds the supplied %s without recomputing it from the radius",
  (field) => {
    const value = "3.234567890145"
    const known = calculate(field, value, "en")![field]
    expect(known.eq(value)).toBe(true)
    expect(known.toSignificantDigits(12).toString()).toBe("3.23456789015")
  }
)
