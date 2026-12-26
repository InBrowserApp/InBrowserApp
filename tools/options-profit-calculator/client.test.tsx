import { afterEach, it, expect } from "vitest"
import { fireEvent, screen, cleanup, render } from "@testing-library/react"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
it("changes direction, clears stale results and resets the scenario", () => {
  render(<Tool lang="en" messages={m} />)
  screen.getByText("600.00")
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.position, "shortCall")
  screen.getByText(m.unlimited)
  screen.getByText("-600.00")
  change(m.position, "shortPut")
  screen.getByText(m.received)
  change(m.premium, "101")
  screen.getByText(m.none)
  change(m.contracts, "0")
  screen.getByText(m.countError)
  expect(screen.queryByText(m.chart)).toBeNull()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.click(screen.getByText(m.reset))
  screen.getByText("600.00")
})
it("displays the original buyer example in RTL locales", () => {
  render(<Tool lang="ar" messages={m} />)
  screen.getByText(m.paid)
  screen.getByText(m.unlimited)
})
