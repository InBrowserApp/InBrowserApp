import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Calculator from "./client"
import { calculate, fields, siUnits } from "./core/force"
import m from "./messages/en.json"

afterEach(cleanup)
const values = { force: "-6", mass: "2", acceleration: "-3" }
test("solves all three signed directions and distinguishes force from mass units", () => {
  for (const target of fields) {
    expect(calculate(target, values, siUnits, "en")).toMatchObject({
      result: values[target],
      si: ["-6 N", "2 kg", "-3 m/s²"],
    })
    const mixed = { force: "-2", mass: "2", acceleration: "-1" }
    expect(
      calculate(
        target,
        mixed,
        { force: "lbf", mass: "lb", acceleration: "g₀" },
        "en"
      ).result
    ).toBe(mixed[target])
  }
})
test("supports zero acceleration and reports impossible or undetermined mass", () => {
  const zeros = { ...values, force: "0", acceleration: "-0" }
  for (const target of ["force", "acceleration"] as const)
    expect(calculate(target, zeros, siUnits, "en").result).toBe("0")
  expect(calculate("mass", zeros, siUnits, "en").error).toBe("zero")
  for (const [force, acceleration] of [
    ["-2", "1"],
    ["0", "2"],
    ["-3", "0"],
  ] as const)
    expect(
      calculate("mass", { ...values, force, acceleration }, siUnits, "en").error
    ).toBe("inconsistent")
})
test("accepts decimal separators without guessing ambiguous groups", () => {
  for (const mass of ["0", "-2", "1.000", "1e4", "X", "2".repeat(21)])
    expect(
      calculate("force", { ...values, mass }, siUnits, "de").invalid
    ).toEqual(["mass"])
  for (const [lang, acceleration, result] of [
    ["de", "−1,5", "-3"],
    ["fr", "-1.125", "-2,25"],
    ["en", "0.0000001", "2E-7"],
  ] as const)
    expect(
      calculate("force", { ...values, acceleration }, siUnits, lang).result
    ).toBe(result)
})
test("keeps input and output units separate, clears and restores an example", () => {
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.queryByText(m.si)).toBeNull()
  edit("Unit for Mass", "g")
  screen.getByText(m.si)
  screen.getByText("0.006")
  edit("Unit for Mass", "kg")
  edit("Unit for Net force", "kN")
  screen.getByText("0.006")
  edit(m.solve, "acceleration")
  edit(m.force, "\u202e-12")
  screen.getByText("-6")
  edit(m.solve, "force")
  screen.getByText("0.006")
  edit(m.mass, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.mass))
  screen.getByText(m.empty)
  edit(m.solve, "mass")
  expect((screen.getByLabelText(m.force) as HTMLInputElement).value).toBe("")
  edit(m.solve, "force")
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe("Net force 6 N")
})
