import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

it("toggles extra replacements without changing the original and clears both editors", () => {
  render(<Tool messages={m} />)
  const input = screen.getByLabelText<HTMLTextAreaElement>(m.source)
  const result = screen.getByLabelText<HTMLTextAreaElement>(m.result)
  fireEvent.click(screen.getByText(m.example))
  expect(document.activeElement).toBe(input)
  expect(result.value).toContain("Łodz, Straße, København")
  const extra = screen.getByRole("checkbox", { name: m.extra })
  fireEvent.click(extra)
  expect(result.value).toContain("Lodz, Strasse, Kobenhavn")
  expect(input.value).toContain("Łódź, Straße")
  fireEvent.click(extra)
  expect(result.value).toContain("Łodz")
  fireEvent.change(input, { target: { value: "plain" } })
  screen.getByText(m.unchanged)
  fireEvent.click(screen.getByText(m.clear))
  expect(input.value).toBe("")
  expect(result.value).toBe("")
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
})
