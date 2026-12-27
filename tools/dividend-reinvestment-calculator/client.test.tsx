import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("updates both projections, hides stale values on errors and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getAllByText("9,769.26")).toHaveLength(2)
  change(m.years, "1")
  change(m.frequency, "annual")
  expect(screen.getByText("0.00")).toBeTruthy()
  change(m.priceGrowth, "")
  const comparison = screen.getByText(m.schedule).closest("details")!
  comparison.open = true
  change(m.price, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.schedule)).toBeNull()
  change(m.price, "1")
  expect(screen.getByText(m.schedule).closest("details")?.open).toBe(true)
  change(m.years, "100")
  expect(screen.getByRole("alert").textContent).toBe(m.large)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.shares))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByRole("status").textContent).toBe(
    m.difference + " — 859.73"
  )
})
it("accepts Arabic decimal input and strips direction controls", () => {
  render(<Client lang="ar" messages={m} />)
  const price = screen.getByLabelText<HTMLInputElement>(m.price)
  fireEvent.change(price, { target: { value: "\u200f٥٠٫٥" } })
  expect(price.value).toBe("٥٠٫٥")
  expect(screen.getByText(m.schedule)).toBeTruthy()
})
