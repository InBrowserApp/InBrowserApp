import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import { test, expect, afterEach } from "vitest"
import Client from "./client"
import { calculate } from "./core/photon"
import m from "./messages/en.json"
afterEach(cleanup)
test("agrees with 500 nm for equivalent vacuum spectral quantities", () => {
  for (const [value, unit] of [
    ["500", "nm"],
    ["500000", "pm"],
    ["0.0005", "mm"],
    ["5e-7", "m"],
    ["599584.916", "GHz"],
    ["599584916", "MHz"],
    ["599584916000000", "Hz"],
    ["2.4796839686640052", "eV"],
    ["2479.6839686640052", "meV"],
    ["2.4796839686640052e-3", "keV"],
    ["2.4796839686640052e-6", "MeV"],
    ["0.5", "µm"],
    ["5000", "Å"],
    ["20000", "cm⁻¹"],
    ["599.584916", "THz"],
    ["3.9728917142978574e-19", "J"],
    ["239.25313127739401829207624", "kJ/mol"],
  ] as const) {
    const r = calculate(value, unit, "en")!
    expect(r.nm.toNumber()).toBeCloseTo(500, 10)
    expect(r.eV.toNumber()).toBeCloseTo(2.479683968664, 10)
  }
  expect(calculate("１，２５", "eV", "de")!.eV.toString()).toBe("1.25")
  for (const t of ["1,000", "-1", "1e-900", "1e400", "0", "9".repeat(65)])
    expect(calculate(t, "nm", "en")).toBeUndefined()
})
test("updates spectral position, units, validation and example", () => {
  render(<Client lang="en" messages={m} />)
  const input = screen.getByRole("textbox")
  const change = (value: string) =>
    fireEvent.change(input, { target: { value } })
  expect(screen.getByText(/2.479683969 eV/)).toBeTruthy()
  fireEvent.click(screen.getByText("1064 nm"))
  expect(screen.getByText(m.longer)).toBeTruthy()
  change("100")
  expect(screen.getByText(m.shorter)).toBeTruthy()
  change("0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  change("1e-100")
  expect(screen.getByText(/e105 THz/)).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.unit), { target: { value: "eV" } })
  change("2")
  expect(screen.getByText(/619.9209922 nm/)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(/599.584916 THz/)).toBeTruthy()
})
test("handles Arabic scientific notation", () => {
  render(<Client lang="ar" messages={m} />)
  fireEvent.change(screen.getByRole("textbox"), { target: { value: "٥.٠e٢" } })
  expect(screen.queryByRole("alert")).toBeNull()
})
