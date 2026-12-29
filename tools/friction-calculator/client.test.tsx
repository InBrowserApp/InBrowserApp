import { afterEach, expect, it, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import FrictionCalculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
it("changes the result unit, copies the force and clears all drafts", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<FrictionCalculator messages={m} lang="en" />)
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.click(button(m.example))
  screen.getByText("30")
  change("Unit for Kinetic friction", "kN")
  screen.getByText("0.03")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith("Kinetic friction = 0.03 kN")
  expect(fireEvent.mouseDown(button(m.clear))).toBe(false)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.normal))
  change(m.solve, "coefficient")
  expect(screen.getByLabelText<HTMLInputElement>(m.kinetic).value).toBe("")
})
it("uses the static limit and removes stale answers when the load cannot be used", () => {
  render(<FrictionCalculator messages={m} lang="en" />)
  fireEvent.click(button(m.static))
  screen.getByText(m.limit)
  fireEvent.click(button(m.example))
  screen.getByText("40")
  change(m.solve, "coefficient")
  change(m.static, "40")
  screen.getByText("0.4")
  change("Unit for Maximum static friction", "lbf")
  screen.getByText("1.779288646")
  change(m.normal, "0")
  screen.getByText(m.impossible)
  expect(button(m.copy).disabled).toBe(true)
  change(m.normal, "-1")
  screen.getByText(m.invalid)
})

it("converts a normal load in pounds-force before displaying a long result", () => {
  render(<FrictionCalculator messages={m} lang="en" />)
  change(m.normal, "120")
  change(m.coefficient, "0.25")
  change("Unit for Normal force", "lbf")
  expect(screen.getByRole("status").textContent).toBe("133.4466485 N")
  change("Unit for Kinetic friction", "lbf")
  expect(screen.getByRole("status").textContent).toBe("30 lbf")
})

it("does not use a hidden sample answer when solving for another quantity", () => {
  render(<FrictionCalculator messages={m} lang="en" />)
  fireEvent.click(button(m.example))
  change(m.normal, "200")
  screen.getByText("50")
  change(m.solve, "coefficient")
  expect(screen.getByLabelText<HTMLInputElement>(m.kinetic).value).toBe("")
  expect(button(m.copy).disabled).toBe(true)
  change(m.kinetic, "50")
  screen.getByText("0.25")
})

it("recalculates the coefficient when the two input forces use different units", () => {
  render(<FrictionCalculator messages={m} lang="en" />)
  change(m.solve, "coefficient")
  change(m.kinetic, "1")
  change(m.normal, "1")
  change(m.unit.replace("{field}", m.normal), "kgf")
  change(m.unit.replace("{field}", m.kinetic), "lbf")
  expect(screen.getByRole("status").textContent).toBe("0.45359237")
})
