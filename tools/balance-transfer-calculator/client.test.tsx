import { it, expect, afterEach } from "vitest"
import { render, screen, cleanup, fireEvent } from "@testing-library/react"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("distinguishes savings, extra cost, ties and incomplete comparisons", () => {
  render(<Calculator lang="en" messages={m} />)
  const result = screen.getByRole("status")
  const fill = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(result.textContent).toContain("358.70")
  fill(m.rate, "0")
  expect(result.textContent).toContain(m.extra)
  fill(m.fee, "0")
  fill(m.after, "0")
  expect(result.textContent).toContain(m.equal)
  fill(m.payment, "0.01")
  expect(result.textContent).toContain(m.long)
  fill(m.balance, "bad")
  expect(screen.getByRole("alert").textContent).toBe(m.amountError)
  expect(result.textContent).toContain(m.empty)
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(document.activeElement).toBe(screen.getByLabelText(m.balance))
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(result.textContent).toContain(m.saved)
})
