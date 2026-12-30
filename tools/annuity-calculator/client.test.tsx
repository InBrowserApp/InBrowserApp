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
it("updates timing, frequency and the active amount and resets", () => {
  render(<Client lang="en" messages={m} />)
  screen.getByText(m.empty)
  press(m.example)
  screen.getByText("248.69")
  fireEvent.click(screen.getByLabelText(m.begin))
  screen.getByText("364.10")
  edit(m.known, "future")
  edit(m.future, "364.10")
  screen.getByText("100.00")
  screen.getByRole("textbox", { name: m.count, description: m.hint })
  edit(m.count, "101")
  expect(screen.getByRole("alert").textContent).toBe(
    m.countError.replace("{max}", "100")
  )
  expect(screen.queryByText("364.10")).toBeNull()
  edit(m.frequency, "monthly")
  expect(screen.queryByRole("alert")).toBeNull()
  edit(m.rate, "-1")
  screen.getByText(m.rateError)
  press(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.payment))
})
it("copies values and timing with directional isolation", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  press(m.example)
  press(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2068248.69\u2069")
  )
})
