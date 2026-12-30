import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const results = () => screen.getAllByRole("status").map((el) => el.textContent)
it("converts both outputs independently and preserves input units", () => {
  render(<Client lang="en" messages={m} />)
  expect(results()).toEqual(["—", "—"])
  press(m.example)
  expect(results()).toEqual(["0.072", "0.012"])
  change("Unit for " + m.energy, "mJ")
  change("Unit for " + m.charge, "mC")
  expect(results()).toEqual(["72", "12"])
  expect(
    screen.getByRole("status", { name: m.charge + " (mC)" }).textContent
  ).toBe("12")
  change("Unit for " + m.capacitance, "nF")
  expect(results()).toEqual(["0.072", "0.012"])
  change("Unit for " + m.capacitance, "µF")
  change(m.voltage, "24")
  expect(results()).toEqual(["288", "24"])
  change(m.solve, "capacitance")
  expect(results()).toEqual(["—", "—"])
  change(m.energy, "0.288")
  expect(results()).toEqual(["1000", "24"])
  change(m.voltage, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.impossible)
  press(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.energy))
  press(m.example)
  expect(results()).toEqual(["1000", "0.012"])
})
it("clears stale results and displays extreme values", () => {
  render(<Client lang="en" messages={m} />)
  change(m.capacitance, "1")
  change(m.voltage, "1")
  expect(results()).toEqual(["5E-7", "1E-6"])
  fireEvent.blur(screen.getByLabelText(m.voltage))
  change(m.voltage, "-3")
  expect(results()).toEqual(["—", "—"])
  expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
  change(m.voltage, "")
  change(m.solve, "capacitance")
  press(m.example)
  expect(results()).toEqual(["1000", "0.012"])
})
it("copies isolated values for RTL readers", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  press(m.example)
  press(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660.012 C\u2069")
  )
})
