import { render, fireEvent, screen, cleanup } from "@testing-library/react"
import { it, expect, vi, afterEach } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("copies the order, responds to mixed units and clears stale totals on invalid input", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  const press = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  press(m.example)
  screen.getByText("25")
  press(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("0.495 m³"))
  edit(m.width + " · " + m.unit, "mm")
  screen.getByText("0.0495")
  edit(m.count, "101")
  screen.getByText(m.integer)
  expect(screen.queryByText("0.0495")).toBeNull()
  edit(m.count, "1")
  edit(m.yield, "")
  press(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.count))
  press(m.example)
  screen.getByText("25")
})
it("isolates RTL clipboard quantities and explains the bag count", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660.495 m³\u2069")
  )
  screen.getByText(m.rounding)
})
