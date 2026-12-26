import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
it("clears stale results and recovers from missing or invalid quotes", () => {
  render(<Client messages={m} lang="en" />)
  const status = screen.getByRole("status")
  const payment = screen.getByLabelText(m.payment)
  expect(status.textContent).toContain("9.2418%")
  fireEvent.change(payment, { target: { value: "150" } })
  expect(status.textContent).toContain(m.shortfall)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(payment, { target: { value: "-1" } })
  expect(payment.getAttribute("aria-invalid")).toBe("true")
  expect(screen.getByText(m.moneyError)).toBeTruthy()
  expect(status.textContent).not.toContain(m.empty)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
  expect(status.textContent).toContain(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(status.textContent).toContain("9.2418%")
})
