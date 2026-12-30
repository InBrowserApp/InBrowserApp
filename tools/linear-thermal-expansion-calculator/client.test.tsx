import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const edit = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
it("recalculates when units and materials change, resets the form and focuses length", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  edit(m.lengthUnit, "ft")
  screen.getByText(m.clear)
  edit(m.lengthUnit, "m")
  press(m.example)
  screen.getByText("10.006 m")
  edit(m.lengthUnit, "cm")
  screen.getByText("10.006 cm")
  edit(m.end, "-300")
  expect(screen.getByRole("alert").textContent).toContain(m.cold)
  expect(screen.queryByText("10.006 cm")).toBeNull()
  edit(m.temperature, "°F")
  edit(m.length, "0")
  screen.getByText(m.positive)
  edit(m.length, "10")
  edit(m.material, "custom")
  const coefficient = screen.getByLabelText(/Linear expansion/)
  fireEvent.change(coefficient, { target: { value: "9000" } })
  screen.getByText(m.range)
  fireEvent.change(coefficient, { target: { value: "0" } })
  screen.getByText("10 cm")
  press(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.length))
  screen.getByText(m.example)
})
it("copies the coefficient, units and results with direction isolation", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  press(m.example)
  press(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206812 µm/(m·K)\u2069")
  )
})
