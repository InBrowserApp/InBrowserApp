import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
function fill(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
it("switches between receipts and quotes without losing input", () => {
  render(<Client lang="en" messages={m} />)
  const status = screen.getByRole("status")
  expect(status.textContent).toContain("96.70")
  fireEvent.click(screen.getByLabelText(m.reverse))
  expect(status.textContent).toContain("103.40")
  expect(screen.getByRole("button", { name: m.copyCharge })).toBeTruthy()
  fill(m.places, "0")
  expect(status.textContent).toContain("103")
  fill(m.target, "0")
  expect(screen.getByText(m.amountError)).toBeTruthy()
  expect(screen.queryByRole("button")).toBeNull()
  fill(m.target, "200")
  expect(status.textContent).toContain("206")
})
it("clears stale values and flags negative proceeds in a comma locale", () => {
  render(<Client lang="de" messages={m} />)
  const status = screen.getByRole("status")
  fill(m.rate, "100")
  expect(screen.getByText(m.rateError)).toBeTruthy()
  fill(m.rate, "2,9")
  fill(m.fixed, "")
  expect(status.textContent).toBe(m.empty)
  fill(m.fixed, "0,30")
  expect(status.textContent).toContain("96,80")
  fill(m.gross, "0,10")
  expect(status.textContent).toContain(m.loss)
})
it("distinguishes small nonzero shares from zero and near-total fees from 100%", () => {
  render(<Client lang="en" messages={m} />)
  fill(m.gross, "10000")
  fill(m.rate, "0")
  fill(m.fixed, "0.01")
  expect(screen.getByText("<0.01%")).toBeTruthy()
  fill(m.fixed, "9999.99")
  expect(screen.getByText(">99.99%")).toBeTruthy()
})
