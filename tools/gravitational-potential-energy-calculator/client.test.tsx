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
const result = () => screen.getByRole("status").textContent

it("converts the result without changing the units of saved inputs", () => {
  render(<Client lang="en" messages={m} />)
  expect(result()).toBe("—")
  press(m.example)
  expect(result()).toBe("98.0665")
  change("Unit for " + m.energy, "kJ")
  expect(result()).toBe("0.0980665")
  change(m.height, "-5")
  change(m.solve, "height")
  expect(result()).toBe("—")
  expect(screen.getByLabelText<HTMLInputElement>(m.energy).value).toBe("")
  change(m.energy, "−98.0665")
  expect(result()).toBe("-5")
  change(m.solve, "mass")
  change(m.height, "5")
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
it("converts untouched standard gravity but preserves custom input digits", () => {
  render(<Client lang="en" messages={m} />)
  press(m.example)
  change("Unit for " + m.gravity, "ft/s²")
  expect(result()).toBe("98.0665")
  change(m.gravity, "10")
  expect(result()).toBe("30.48")
  change("Unit for " + m.gravity, "m/s²")
  expect(result()).toBe("100")
})
it.each(["ar", "he"])(
  "isolates signed measurements in %s clipboard text",
  (lang) => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    press(m.example)
    change(m.height, "-5")
    press(m.copy)
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u2066-5 m\u2069")
    )
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u2066" + result() + " J\u2069")
    )
  }
)

it("keeps standard gravity exact at a rounding boundary and allows a blank value", () => {
  render(<Client lang="en" messages={m} />)
  change(m.mass, "10199")
  change(m.height, "1")
  expect(result()).toBe("100018.0234")
  change("Unit for " + m.gravity, "ft/s²")
  expect(result()).toBe("100018.0234")
  change(m.gravity, "")
  expect(result()).toBe("—")
})

it("reuses the displayed energy as input without overflowing large products", () => {
  render(<Client lang="en" messages={m} />)
  change(m.mass, "1")
  change(m.height, "-1e-7")
  change(m.gravity, "1")
  const energy = result()!
  expect(energy).toBe("-1E-7")
  change(m.solve, "height")
  change(m.energy, energy)
  expect(result()).toBe("-1E-7")
  change(m.solve, "energy")
  for (const label of [m.mass, m.height, m.gravity]) change(label, "10000e100")
  expect(result()).toBe("1E312")
})
