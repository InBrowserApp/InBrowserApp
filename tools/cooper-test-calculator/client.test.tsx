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

it("keeps unfinished drafts without reviving the example or a previous result", () => {
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const edit = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  edit(m.total, "")
  click(m.track)
  screen.getByText(m.empty)
  edit(m.laps, "7")
  screen.getByText("2,800 m")
  click(m.distance)
  edit(m.total, "2.7")
  click(m.track)
  screen.getByText(m.empty)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.distance)
  screen.getByDisplayValue("2.7")
  edit(m.unit, "km")
  screen.getByText("2,700 m")
})
