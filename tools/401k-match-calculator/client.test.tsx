import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const edit = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
it("updates the result when a tier is active and clears stale outputs on errors", () => {
  render(<Client messages={m} lang="en" />)
  const check = screen.getByRole("checkbox")
  expect(screen.getByRole("status").textContent).toContain("$1,200.00")
  edit(m.first, "3")
  edit(m.match, "100")
  fireEvent.click(check)
  screen.getByText(m.empty)
  edit(m.next, "2")
  edit(m.match2, "50")
  screen.getByText("$2,100.00")
  edit(m.next, "98")
  screen.getByText(m.tooWide)
  expect(screen.getByLabelText(m.next).getAttribute("aria-describedby")).toBe(
    screen.getByRole("alert").id
  )
  edit(m.next, "0")
  screen.getByText(m.badBand)
  expect(screen.getByText(m.copy).closest("button")).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(check)
  expect(screen.getByRole("status").textContent).toContain("$1,800.00")
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.pay))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByLabelText(m.pay)).toHaveProperty("value", "60000")
})
it("keeps RTL output isolated and accepts Arabic decimal digits", () => {
  render(<Client messages={m} lang="ar" />)
  edit(m.pay, "\u200f١٠٠٫٥٠")
  expect(screen.getByLabelText(m.pay)).toHaveProperty("value", "١٠٠٫٥٠")
  expect(screen.getByRole("status").textContent).toContain("\u2066")
})
