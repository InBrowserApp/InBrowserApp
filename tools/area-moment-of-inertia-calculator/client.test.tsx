import { afterEach, expect, test } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)

test("removes stale results when the opening closes and ignores hidden dimensions", () => {
  render(<Client lang="en" messages={m} />)
  const shape = screen.getByLabelText(m.shape)
  expect(screen.getByText("5000 mm²")).toBeTruthy()
  fireEvent.change(shape, { target: { value: "box" } })
  expect(screen.getByText("864 mm²")).toBeTruthy()
  const wall = screen.getByLabelText(/Wall thickness/)
  fireEvent.change(wall, { target: { value: "25" } })
  expect(screen.getByRole("alert").textContent).toBe(m.thin)
  fireEvent.change(screen.getByLabelText(m.units), { target: { value: "in" } })
  expect(screen.getByRole("alert").textContent).toBe(m.thin)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(screen.getByLabelText(m.units), { target: { value: "mm" } })
  expect(wall.getAttribute("aria-invalid")).toBe("true")
  expect(screen.queryByText("864 mm²")).toBeNull()
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(shape, { target: { value: "rectangle" } })
  expect(screen.getByText("5000 mm²")).toBeTruthy()
})

test("changes physical units, clears the section and restores the example", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.units), { target: { value: "cm" } })
  expect(screen.getByDisplayValue("5")).toBeTruthy()
  expect(screen.getByText("50 cm²")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(screen.queryByText("50 cm²")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByText("50 cm²")).toBeTruthy()
})
