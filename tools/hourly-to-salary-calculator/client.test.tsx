import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("copies converted annual pay, handles errors and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("52,000.00")).toBeTruthy()
  edit(m.period, "annual")
  edit(m.amount, "62,400")
  expect(screen.getByText("30.00")).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Every two weeks: 2,400.00")
  )
  edit(m.hours, "32")
  expect(screen.getByText("37.50")).toBeTruthy()
  edit(m.weeks, "53")
  expect(screen.getByRole("alert").textContent).toBe(m.weeksError)
  expect(screen.queryByText("37.50")).toBeNull()
  edit(m.weeks, "50")
  click(m.clear)
  expect(screen.getByLabelText(m.period)).toHaveProperty("value", "annual")
  expect(screen.getByLabelText(m.hours)).toHaveProperty("value", "32")
  expect(screen.getByLabelText(m.weeks)).toHaveProperty("value", "50")
  expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.example)
  expect(screen.getByText("52,000.00")).toBeTruthy()
})
