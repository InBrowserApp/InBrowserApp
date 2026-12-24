import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("switches targets, changes the output unit, copies and clears the estimate", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.solve, "half")
  change(m.unit.replace("{field}", m.half), "min")
  expect(screen.getByRole("status").textContent).toContain("120")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Half-life 120 min")
  )
  change(m.remaining, "100")
  expect(screen.getByRole("alert").textContent).toBe(m.growth)
  change(m.solve, "initial")
  expect(screen.getByLabelText(m.half)).toHaveProperty("value", "2")
  change(m.half, "1\u202e20")
  expect(screen.getByRole("status").textContent).toContain("800")
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.remaining))
  click(m.example)
  expect(screen.getByRole("status").textContent).toContain("80")
})
test("retains pending inputs and the unrounded solution when changing the unknown", () => {
  render(<Calculator lang="ar" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  fireEvent.click(screen.getByText(m.clear))
  change(m.initial, "100")
  change(m.solve, "initial")
  change(m.solve, "remaining")
  expect(screen.getByLabelText(m.initial)).toHaveProperty("value", "100")
  change(m.unit.replace("{field}", m.half), "yr")
  change(m.unit.replace("{field}", m.elapsed), "s")
  change(m.elapsed, "1")
  change(m.half, "5730")
  expect(screen.getByRole("status").textContent).toContain("99.999")
  change(m.solve, "elapsed")
  expect(screen.getByRole("status").textContent).toContain("Elapsed time 1 s")
  change(m.solve, "half")
  expect(screen.getByRole("status").textContent).toContain("Half-life 5730 yr")
})
