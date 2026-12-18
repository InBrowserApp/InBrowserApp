import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate, fields } from "./core/dens"
import m from "./messages/en.json"

afterEach(cleanup)
const units = { density: "kg/m³", mass: "g", volume: "cm³" }
const values = { density: "2700", mass: "270", volume: "100" }
test("solves each direction with mixed units and US liquid gallons", () => {
  for (const target of fields) {
    expect(calculate(target, values, units, "en").result).toBe(values[target])
    const oil = { density: "0.92", mass: "1840", volume: "2" }
    expect(
      calculate(target, oil, { density: "g/mL", mass: "g", volume: "L" }, "en")
        .result
    ).toBe(oil[target])
  }
  expect(
    calculate(
      "volume",
      { ...values, density: "1", mass: "16" },
      { density: "lb/US gal", mass: "oz", volume: "in³" },
      "en"
    ).result
  ).toBe("231")
})
test("accepts positive localized decimals and avoids ambiguous groupings", () => {
  const result = (mass: string, lang = "de") =>
    calculate("density", { ...values, mass }, units, lang)
  for (const input of ["1.000", "12x", "1e2", "-1", "0", "0".repeat(21)])
    expect(result(input).invalid).toEqual(["mass"])
  expect(result("1,25").result).toBe("12,5")
  expect(result("1.125", "fr").result).toBe("11,25")
  expect(result("0.000000001", "en").result).toBe("1E-8")
  expect(result(" ").result).toBeUndefined()
})
test("keeps input and output units separate and resets the example", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  screen.getByText("2.7")
  screen.getByText("2700 kg/m³")
  edit("Unit for Density", "kg/m³")
  screen.getByText("2700")
  expect(screen.getByRole("status", { name: m.density }).textContent).toBe(
    "2700 kg/m³"
  )
  screen.getByText("2.7 g/cm³")
  expect(screen.queryByText("2700 kg/m³")).toBeNull()
  edit(m.solve, "mass")
  expect(screen.getByLabelText(m.density)).toHaveProperty("value", "")
  edit(m.density, "0.92")
  edit("Unit for Volume", "L")
  edit(m.volume, "2")
  screen.getByText("1840")
  edit(m.solve, "density")
  screen.getByText("135")
  edit(m.mass, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.mass))
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("2.7")
})

test("removes direction controls before displaying and parsing pasted values", () => {
  render(<Calculator lang="de" messages={m} />)
  const field = screen.getByLabelText(m.mass)
  fireEvent.change(field, { target: { value: "\u202E123" } })
  expect(field).toHaveProperty("value", "123")
  screen.getByText("1,23")
  fireEvent.change(field, { target: { value: "\u200E1.000" } })
  expect(field).toHaveProperty("value", "1.000")
  screen.getByText(m.invalid)
})
