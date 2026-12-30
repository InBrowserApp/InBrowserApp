import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
it("loads a comparable sales example and removes stale results when invalid", () => {
  render(<Client messages={m} lang="en" />)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText(m.elastic)).toBeTruthy()
  expect(screen.getByText("-40")).toBeTruthy()
  fill(m.q2, "120")
  expect(screen.getByText(m.unit)).toBeTruthy()
  expect(screen.getByText(m.same)).toBeTruthy()
  fill(m.p2, "10")
  expect(screen.getByRole("alert").textContent).toBe(m.equal)
  expect(screen.queryByText(m.unit)).toBeNull()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fill(m.p2, "-5")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.p1))
})
it("signals a near tie and supports negative results in RTL text", () => {
  render(<Client messages={m} lang="he" />)
  fireEvent.click(screen.getByText(m.example))
  fill(m.q1, "12")
  fill(m.q2, "\u200f9.9999999999999999999999")
  expect(screen.getByText(m.elastic)).toBeTruthy()
  expect(screen.getByText(/≈ .*[-−]1$/).getAttribute("dir")).toBe("ltr")
  expect(screen.getByText("≈ 120")).toBeTruthy()
  fill(m.q2, "10.00000000001")
  expect(screen.queryByText(/≈/)).toBeNull()
  fill(m.q2, "14")
  expect(screen.getByText(m.same)).toBeTruthy()
})

it("marks rounded revenue while showing the exact difference", () => {
  render(<Client messages={m} lang="en" />)
  fill(m.p1, "100000000000000000000000")
  fill(m.p2, "100000000000000000000001")
  fill(m.q1, "1")
  fill(m.q2, "1")
  expect(screen.getByText("1E23")).toBeTruthy()
  expect(screen.getByText("≈ 1E23")).toBeTruthy()
  expect(screen.getByText("+1")).toBeTruthy()
})
