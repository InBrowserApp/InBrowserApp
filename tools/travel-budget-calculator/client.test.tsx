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
it("updates the budget comparison and recovers from invalid input", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  edit(m.fares, "75")
  screen.getByText(m.clear)
  edit(m.fares, "")
  press(m.example)
  screen.getByText("1,100.00")
  screen.getByText(m.left)
  edit(m.limit, "900")
  screen.getByText(m.over)
  edit(m.days, "1")
  screen.getByText(m.nightError)
  expect(screen.queryByText("1,100.00")).toBeNull()
  edit(m.nights, "0")
  screen.getByText(m.noNights)
  edit(m.stay, "")
  edit(m.limit, "")
  expect(screen.queryByRole("alert")).toBeNull()
  press(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.people))
  screen.getByText(m.empty)
})
it("copies a localized breakdown and isolates RTL amounts", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  press(m.example)
  press(m.copy)
  for (const v of ["137.50", "1,100.00", "1200", "550.00"])
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u2068" + v + "\u2069")
    )
})
