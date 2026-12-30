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
it("updates the final payment, removes stale totals and restores focus on reset", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  press(m.example)
  screen.getByText("93,653.92")
  edit(m.due, "360")
  expect(screen.getByRole("alert").textContent).toBe(m.dueError)
  expect(screen.queryByText("93,653.92")).toBeNull()
  edit(m.due, "60")
  edit(m.amount, "0.01")
  screen.getByText(m.rounding)
  edit(m.amount, "3600")
  edit(m.rate, "0")
  screen.getByText("3,010.00")
  press(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
})
it("copies both periods and isolates amounts in RTL", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  press(m.example)
  press(m.copy)
  for (const value of ["360", "60", "93,653.92"])
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u2068" + value + "\u2069")
    )
})
