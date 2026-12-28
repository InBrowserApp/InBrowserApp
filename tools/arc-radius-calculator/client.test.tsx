import { afterEach, expect, it } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

it("shows which arc the height selects and keeps measurements when relabeling", () => {
  render(<Client lang="en" messages={m} />)
  expect(screen.getByText("850 mm")).toBeTruthy()
  expect(screen.getByText(m.minor)).toBeTruthy()
  const height = screen.getByLabelText(/Arc height/)
  fireEvent.change(height, { target: { value: "400" } })
  expect(screen.getByText(m.half)).toBeTruthy()
  fireEvent.change(height, { target: { value: "800" } })
  expect(screen.getByText(m.major)).toBeTruthy()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "cm" } })
  expect(screen.getByText("500 cm")).toBeTruthy()
})

it("removes invalid results, clears and restores the measured example", () => {
  render(<Client lang="en" messages={m} />)
  const chord = screen.getByLabelText(/Chord length/)
  fireEvent.change(chord, { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(chord, { target: { value: "1e200" } })
  expect(screen.getByText(m.range)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(document.activeElement).toBe(chord)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByText("850 mm")).toBeTruthy()
})

it("keeps shallow arc results visible in scientific notation", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(/Arc height/), {
    target: { value: "1e-8" },
  })
  expect(screen.getByText("8E12 mm")).toBeTruthy()
  expect(screen.getByText("800 mm")).toBeTruthy()
})
