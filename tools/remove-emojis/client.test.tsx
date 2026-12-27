import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

it("loads an example, toggles spacing without changing the source, and clears", () => {
  render(<Tool messages={m} />)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.source)
  const result = screen.getByLabelText<HTMLTextAreaElement>(m.result)
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(input)
  expect(result.value).toBe("Coffeebreak \nTrip2026 \n© Studio #42")
  fireEvent.click(screen.getByRole("checkbox", { name: m.space }))
  expect(result.value).toContain("Coffee break")
  expect(input.value).toBe(m.sample)
  fireEvent.click(screen.getByText(m.clear))
  expect(result.value).toBe("")
  expect(input.value).toBe("")
})
it("distinguishes no matches from a result with no copyable text", () => {
  render(<Tool messages={m} />)
  const input = screen.getByLabelText(m.source)
  fireEvent.change(input, { target: { value: "©" } })
  screen.getByText(m.unchanged)
  fireEvent.change(input, { target: { value: "👩🏽‍💻 🇯🇵" } })
  screen.getByText(m.removed)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
})
