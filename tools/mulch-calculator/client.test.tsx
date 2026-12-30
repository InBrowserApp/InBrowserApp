import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function change(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
function press(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
const output = () => screen.getByLabelText(m.needed).textContent
it("keeps metric and customary drafts separate and resets the current example", () => {
  render(<Client lang="en" messages={m} />)
  expect(output()).toBe("—")
  press(m.example)
  expect(output()).toBe("0.6 m³ · 600 L")
  change(m.units, "ft")
  expect(output()).toBe("—")
  change(m.mode, "rectangle")
  press(m.example)
  expect(output()).toBe("1 yd³ · 27 ft³")
  change("Existing depth (in)", "3")
  expect(screen.getByText(m.enough)).toBeDefined()
  press(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText("Length (ft)"))
  change(m.units, "m")
  expect(screen.getByLabelText<HTMLSelectElement>(m.mode).value).toBe("area")
  expect(screen.getByLabelText<HTMLInputElement>("Area (m²)").value).toBe("20")
  change(m.mode, "rectangle")
  expect(output()).toBe("—")
  change(m.mode, "area")
  expect(output()).toBe("0.6 m³ · 600 L")
})
it("clears invalid measurements without hiding a valid volume for an invalid price", () => {
  render(<Client lang="en" messages={m} />)
  change("Area (m²)", "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  change("Area (m²)", "1")
  change(m.perBag, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.negative)
  expect(output()).toBe("0.05 m³ · 50 L")
})
it("copies both volume units with directional isolation", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  press(m.example)
  press(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660.6 m³ · 600 L\u2069")
  )
})
