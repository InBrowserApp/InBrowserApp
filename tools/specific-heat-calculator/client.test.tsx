import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, fields, defaults } from "./core/heat"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const cooling = { heat: "-41840", mass: "500", specific: "4184", change: "-20" }
test("solves each quantity for cooling water and distinguishes total heat capacity", () => {
  for (const k of fields)
    expect(calculate(k, cooling, defaults, "en")).toMatchObject({
      result: cooling[k],
      capacity: "2092 J/K",
    })
})
test("uses temperature intervals and thermochemical calories", () => {
  const u = { heat: "kcal", mass: "kg", specific: "cal/(g·°C)", change: "°F" }
  const input = { heat: "-10", mass: "0.5", specific: "1", change: "−36" }
  expect(calculate("heat", input, u, "en").result).toBe("-10")
  expect(calculate("change", input, u, "en").result).toBe("-36")
  expect(calculate("mass", input, { ...u, mass: "mg" }, "en").result).toBe(
    "500000"
  )
  expect(
    calculate("specific", input, { ...u, specific: "J/(g·°C)" }, "en").result
  ).toBe("4.184")
})
test("zero heat or temperature change can be a result but cannot determine a material", () => {
  const none = { ...cooling, heat: "0", change: "0" }
  for (const k of ["heat", "change"] as const)
    expect(calculate(k, none, defaults, "en").result).toBe("0")
  for (const k of ["specific", "mass"] as const) {
    expect(calculate(k, none, defaults, "en").error).toBe("zero")
    for (const heat of ["0", "3"])
      expect(calculate(k, { ...cooling, heat }, defaults, "en").error).toBe(
        "inconsistent"
      )
  }
})
test("supports local decimal and exponent notation and rejects malformed or nonpositive inputs", () => {
  const heat = (mass: string) =>
    calculate("heat", { ...cooling, mass }, defaults, "de")
  expect(heat("0,5").result).toBe("-41,84")
  expect(heat("๕๐๐").result).toBe("-41840")
  expect(heat("５×10^2").result).toBe("-41840")
  expect(heat("1e-12").result).toContain("E")
  for (const n of ["1e81", "1e-81", "-1e81"])
    expect(heat(n).error).toBe("range")
  expect(heat("1e-80").result).toBeTruthy()
  expect(heat("0").error).toBe("positive")
  for (const v of ["x", "1.000", "1".repeat(21)])
    expect(heat(v).error).toBe("invalid")
})
test("applies presets in SI units and keeps output units separate from input", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  screen.getByText("41840")
  edit("Unit for Heat transferred", "kJ")
  screen.getByText("41.84")
  edit("Unit for Specific heat capacity", "J/(g·°C)")
  click(m.aluminum)
  screen.getByText("9")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Heat capacity · 450 J/K")
  )
  edit(m.solve, "specific")
  expect(
    screen.getByLabelText("Unit for Heat transferred").getAttribute("dir")
  ).toBe("ltr")
  edit(m.heat, "-9000")
  expect(screen.getByRole("alert").textContent).toBe(m.inconsistent)
  edit(m.change, "-20")
  screen.getByText("900")
  edit(m.solve, "heat")
  expect((screen.getByLabelText(m.specific) as HTMLInputElement).value).toBe("")
  expect(
    (screen.getByRole("button", { name: m.copy }) as HTMLButtonElement).disabled
  ).toBe(true)
  edit(m.specific, "1e81")
  expect(screen.getByRole("alert").textContent).toContain(m.range)
  edit(m.solve, "specific")
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.heat))
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("4184")
})
test("isolates formula and signed clipboard values for RTL", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066Q = m × c × ΔT\u2069")
  )
})
