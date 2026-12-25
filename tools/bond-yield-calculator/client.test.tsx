import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("changing frequency validates the term, clearing and reloading restores the example", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const years = screen.getByLabelText(m.years)
  fireEvent.change(years, { target: { value: "2.25" } })
  expect(screen.getByRole("alert").textContent).toBe(m.yearsError)
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.change(screen.getByLabelText(m.frequency), {
    target: { value: "quarterly" },
  })
  expect(screen.getByText("1,012.50")).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", false)
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  fireEvent.click(button(m.example))
  expect(screen.getByText("6.1776%")).toBeTruthy()
})
