import { fireEvent, render, screen } from "@testing-library/react"
import { test, expect } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

test("edits a trip, changes units, clears, and recovers from a reversed odometer", () => {
  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  screen.getByText("29.4")
  click(m.clear)
  click(m.example)
  change(m.distanceUnit, "mi")
  change(m.fuelUnit, "US gal")
  change(m.fuel, "10")
  fireEvent.change(screen.getByRole("textbox", { name: m.trip }), {
    target: { value: "300" },
  })
  screen.getByText("300 mi")
  fireEvent.click(screen.getByRole("radio", { name: m.odometer }))
  fireEvent.click(screen.getByRole("radio", { name: m.trip }))
  screen.getByText("300 mi")
  fireEvent.click(screen.getByRole("radio", { name: m.odometer }))
  change(m.start, "99999")
  screen.getByText(m.order)
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.start))
  click(m.example)
  screen.getByText("500 km")
  screen.getByText("35.31")
})
