import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("switches rules live, clears stale output and restores the example", () => {
  render(<Calculator lang="en" messages={m} />)
  const balance = screen.getByLabelText(m.balance)
  expect(screen.getByText("91.35")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.plus))
  expect(screen.getByText("135.00")).toBeTruthy()
  fireEvent.change(balance, { target: { value: "-1" } })
  expect(screen.getByRole("alert").textContent).toBe(m.amountError)
  expect(screen.queryByText("135.00")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(balance)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("91.35")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.percent), { target: { value: "1" } })
  expect(screen.getByRole("alert").textContent).toBe(m.tooSmall)
})

test("copies a shared payment warning once without assigning it to one plan", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.percent), { target: { value: "1" } })
  expect(screen.queryByText(m.minimum)).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    [m.first + " — 30.45", m.firstInterest + " — 45.00", m.tooSmall].join("\n")
  )
})
