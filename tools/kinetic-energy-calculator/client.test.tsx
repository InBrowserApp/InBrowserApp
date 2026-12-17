import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate, fields } from "./core/kinetic"
import m from "./messages/en.json"

afterEach(cleanup)
const units = { energy: "J", mass: "kg", speed: "m/s" }
const values = { energy: "9", mass: "2", speed: "3" }
test("solves all three directions including rest and mixed units", () => {
  for (const target of fields)
    expect(calculate(target, values, units, "en")).toMatchObject({
      result: values[target],
      momentum: "6 kg·m/s",
    })
  const mixed = { energy: "25", mass: "500", speed: "36" }
  const selected = { energy: "J", mass: "g", speed: "km/h" }
  for (const target of fields)
    expect(calculate(target, mixed, selected, "en")).toMatchObject({
      result: mixed[target],
      momentum: "5 kg·m/s",
    })
  const rest = { ...values, energy: "0", speed: "-0" }
  expect(calculate("energy", rest, units, "en").result).toBe("0")
  expect(calculate("speed", rest, units, "en").result).toBe("0")
  expect(calculate("mass", rest, units, "en").error).toBe("positive")
  expect(
    calculate("mass", { ...values, speed: "0" }, units, "en").invalid
  ).toEqual(["speed"])
})
test("validates local decimals, positive mass and classical speed limits", () => {
  for (const mass of ["1.000", "bad", "-1", "0", "1e3", "1".repeat(21)])
    expect(
      calculate("energy", { ...values, mass }, units, "de").invalid
    ).toEqual(["mass"])
  expect(
    calculate("energy", { ...values, mass: "1,5" }, units, "de").result
  ).toBe("6,75")
  expect(
    calculate("energy", { ...values, mass: "1.125" }, units, "fr").result
  ).toBe("5,0625")
  expect(
    calculate("energy", { ...values, mass: "0.0000001" }, units, "en").result
  ).toBe("4.5E-7")
  for (const target of ["energy", "mass"] as const)
    expect(
      calculate(target, { ...values, speed: "29979245.8" }, units, "en")
    ).toMatchObject({ error: "limit", invalid: ["speed"] })
  expect(
    calculate("speed", { ...values, energy: "900000000000000" }, units, "en")
  ).toMatchObject({ error: "limit", invalid: ["energy", "mass"] })
})
test("keeps input units when changing output units, clears and restores an example", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  edit("Unit for Speed", "km/h")
  edit(m.speed, "36")
  edit("Unit for Kinetic energy", "kJ")
  expect(screen.getByText("0.1")).toBeTruthy()
  edit(m.solve, "speed")
  edit(m.energy, "100")
  expect(screen.getByText("10")).toBeTruthy()
  edit(m.solve, "energy")
  expect(screen.getByText("0.1")).toBeTruthy()
  edit(m.mass, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.mass))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("9")).toBeTruthy()
})
