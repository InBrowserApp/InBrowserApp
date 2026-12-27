import { it, expect, afterEach } from "vitest"
import { render, screen, fireEvent, cleanup } from "@testing-library/react"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("updates equivalent modes, invalidates copy and restores the example", () => {
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.distance)
  change(m.unit, "km")
  screen.getByDisplayValue("2.4")
  click(m.track)
  change(m.extra, "100")
  screen.getByText("2,500 m")
  click(m.distance)
  screen.getByDisplayValue("2.5")
  change(m.total, "")
  screen.getByText(m.empty)
  change(m.total, "42")
  screen.getByText(m.range)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.reset)
  screen.getByText("42.4 mL/kg/min")
})
it("renders the estimate in RTL locales", () => {
  render(<Tool lang="ar" messages={m} />)
  screen.getByText(/mL\/kg\/min/)
})
