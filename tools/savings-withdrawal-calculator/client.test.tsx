import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("shows partial withdrawals, yearly totals, copy and the cap", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("9 years, 2 months")).toBeTruthy()
  fireEvent.click(screen.getByText(m.schedule, { selector: "summary" }))
  expect(screen.getByText("91,851.68")).toBeTruthy()
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("997.68"))
  fill(m.increase, "")
  fill(m.rate, "0")
  fill(m.balance, "12000")
  expect(screen.getByText("1 year")).toBeTruthy()
  expect(screen.queryByText(m.partial)).toBeNull()
  expect(screen.getByText(m.final)).toBeTruthy()
  fill(m.payment, "1")
  expect(screen.getByText(m.horizon)).toBeTruthy()
  fill(m.increase, "101")
  expect(screen.queryByText(m.empty)).toBeNull()
  fill(m.increase, "")
  fill(m.payment, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.amountError)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.balance))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fill(m.balance, "   ")
  click(m.example)
  fill(m.balance, "1")
  expect(screen.getByText("0 months")).toBeTruthy()
})
