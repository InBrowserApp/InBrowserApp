import { afterEach, expect, it, vi } from "vitest"
import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import FrictionCalculator from "./client"
import he from "./messages/he.json"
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
  change("Unit for Kinetic friction", "kN")
  const output = screen.getByRole("status")
  let focusedValue = ""
  output.addEventListener("focus", () => {
    focusedValue = output.textContent ?? ""
  })
  fireEvent.click(button(m.example))
  await waitFor(() => expect(focusedValue).toBe("0.03 kN"))
  expect(document.activeElement).toBe(output)
  screen.getByText("0.03")
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith("Kinetic friction = 0.03 kN")
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.normal))
  expect(screen.getByLabelText<HTMLInputElement>(m.normal).value).toBe("")
  expect(button(m.copy).disabled).toBe(true)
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
  screen.getByRole("textbox", { name: m.normal, description: "lbf" })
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

it.each([
  ["normal", m.normal, "0.12 kN"],
  ["friction", m.kinetic, "0.03 kN"],
])(
  "keeps the %s input and output units separate when switching targets",
  (target, label, result) => {
    render(<FrictionCalculator lang="en" messages={m} />)
    const unit = m.unit.replace("{field}", label)
    change(m.solve, target)
    change(unit, "kN")
    change(m.solve, "coefficient")
    fireEvent.click(button(m.example))
    change(m.solve, target)
    change(m.coefficient, "0.25")
    expect(screen.getByRole("status").textContent).toBe(result)
    change(m.solve, "coefficient")
    expect(
      screen.getByRole<HTMLSelectElement>("combobox", { name: unit }).value
    ).toBe("N")
    expect(screen.getByRole("status").textContent).toBe("0.25")
    change(m.solve, target)
    expect(screen.getByRole("status").textContent).toBe(result)
    fireEvent.click(button(m.clear))
    fireEvent.click(button(m.example))
    expect(screen.getByRole("status").textContent).toBe(result)
  }
)

it("keeps the number and unit together in RTL notes and strips pasted bidi controls", async () => {
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<FrictionCalculator lang="he" messages={he} />)
  const normal = screen.getByLabelText<HTMLInputElement>(he.normal)
  fireEvent.change(normal, { target: { value: "\u2066120\u2069" } })
  expect(normal.value).toBe("120")
  change(he.coefficient, "0.25")
  fireEvent.click(button(he.copy))
  await screen.findByText(he.copied)
  expect(copy).toHaveBeenCalledWith(he.kinetic + " = \u206630 N\u2069")
})

it("preserves a hidden measurement and its unit when loading an example", () => {
  render(<FrictionCalculator messages={m} lang="en" />)
  const loadUnit = m.unit.replace("{field}", m.normal)
  change(m.normal, "2")
  change(loadUnit, "kN")
  change(m.solve, "normal")
  fireEvent.click(button(m.example))
  screen.getByText("120")
  change(m.solve, "friction")
  expect(screen.getByLabelText<HTMLInputElement>(m.normal).value).toBe("2")
  expect(screen.getByLabelText<HTMLSelectElement>(loadUnit).value).toBe("kN")
  screen.getByText("500")
})
