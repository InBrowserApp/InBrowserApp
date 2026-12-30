import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
const press = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const result = () => screen.getByRole("status").textContent

it("converts the result without changing the units of saved inputs", () => {
  render(<Client lang="en" messages={m} />)
  expect(result()).toBe("—")
  press(m.example)
  expect(result()).toBe("98.0665")
  change("Unit for " + m.energy, "kJ")
  expect(result()).toBe("0.0980665")
  change(m.solve, "height")
  expect(result()).toBe("5")
  change(m.energy, "−98.0665")
  expect(result()).toBe("-5")
  change(m.solve, "mass")
  expect(screen.getByRole("alert").textContent).toBe(m.impossible)
  change(m.height, "-5")
  expect(result()).toBe("2")
  change("Unit for " + m.height, "cm")
  expect(result()).toBe("200")
  press(m.clear)
  expect(result()).toBe("—")
  expect(document.activeElement).toBe(screen.getByLabelText(m.energy))
})
it("defers partial signs while typing and describes field errors", () => {
  render(<Client lang="en" messages={m} />)
  const field = screen.getByLabelText(m.height)
  fireEvent.focus(field)
  change(m.height, "-")
  expect(screen.queryByRole("alert")).toBeNull()
  fireEvent.blur(field)
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  change(m.height, "\u200E−2")
  change(m.mass, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  change(m.mass, "1")
  expect(result()).toBe("-19.6133")
})
it("keeps a very small energy change visible", () => {
  render(<Client lang="en" messages={m} />)
  change(m.mass, "1")
  change(m.gravity, "10")
  change(m.height, "0.00000001")
  expect(result()).toBe("1E-7")
})
