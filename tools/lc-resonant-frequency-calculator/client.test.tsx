import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, example, defaults } from "./resonance"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("computes LC resonance and the two opposite tolerance corners", () => {
  expect(calculate("frequency", example, defaults, 5, 10, "en").result).toEqual(
    {
      value: "5.03292121",
      minimum: "4.68305372",
      maximum: "5.44298421",
    }
  )
})
test("solves for nominal components and applies tolerances at the specified frequency", () => {
  expect(
    calculate("inductance", example, defaults, 5, 10, "en").result
  ).toEqual({
    value: "10.1321184",
    minimum: "4.65242105",
    maximum: "5.4073807",
  })
  expect(
    calculate("capacitance", example, defaults, 0, 0, "en").result
  ).toEqual({
    value: "101.321184",
    minimum: "5",
    maximum: "5",
  })
})
test("handles locale decimals, scientific notation, and invalid input", () => {
  expect(
    calculate(
      "frequency",
      { ...example, inductance: "５，０" },
      defaults,
      1,
      2,
      "de"
    ).result?.value
  ).toBe("7,11762543")
  expect(
    calculate(
      "frequency",
      { ...example, inductance: "1E-8" },
      { ...defaults, frequency: "Hz" },
      0,
      20,
      "fr"
    ).result?.value
  ).toBe("1.59154943E11")
  for (const capacitance of ["-1", "0", "x", "1e999", "1234567890123456"]) {
    expect(
      calculate("frequency", { ...example, capacitance }, defaults, 0, 0, "en")
        .invalid
    ).toEqual(["capacitance"])
  }
})
test("keeps units independent, copies the range and clears stale output", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change("Unit for " + m.frequency, "kHz")
  screen.getByText("5032.92121")
  screen.getByRole("status", { name: m.frequency + " (kHz)" })
  change(m.solve, "capacitance")
  change(m.lTolerance, "0")
  change(m.cTolerance, "0")
  screen.getByText("101.321184")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(expect.stringContaining("5 – 5 MHz"))
  change("Unit for " + m.frequency, "kHz")
  screen.getByText("101321184")
  change(m.frequency, "0")
  screen.getByText(m.invalid)
  expect(screen.queryByText(m.range)).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  change(m.frequency, "  ")
  click(m.example)
  screen.getByText("101.321184")
})
