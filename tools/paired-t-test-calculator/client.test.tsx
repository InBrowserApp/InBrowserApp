import { afterEach, it, expect } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
it("loads and clears the sample, explains missing data and updates results", () => {
  render(<Client messages={m} lang="en" />)
  const input = screen.getByLabelText(m.input)
  const status = screen.getByRole("status")
  expect(status.textContent).toBe(m.empty)
  fireEvent.change(input, { target: { value: "1 2" } })
  expect(status.textContent).toContain(m.few)
  expect(input.getAttribute("aria-invalid")).toBe("false")
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(input)
  expect(status.textContent).toContain("0.0254636")
  fireEvent.change(input, { target: { value: "10 14\n10\t" } })
  expect(screen.getByText(m.invalid.replace("{row}", "2"))).toBeTruthy()
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(input, { target: { value: "10 14\n8 12" } })
  expect(screen.getByText(m.constant)).toBeTruthy()
  fireEvent.change(input, { target: { value: "10 14\n8 10" } })
  expect(status.textContent).toContain("0.204833")
  fireEvent.click(screen.getByText(m.clear))
  expect(status.textContent).toBe(m.empty)
})
