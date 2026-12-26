// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react"
import { expect, test } from "vitest"
import Client from "./client"
import m from "./messages/en.json"

test("switches units without changing the estimate, handles errors and resets", () => {
  render(<Client lang="en" messages={m} />)
  const initial = screen.getByRole("status").textContent
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  change(m.temperature, "°F")
  screen.getByDisplayValue("68")
  screen.getByDisplayValue("212")
  expect(screen.getByRole("status").textContent).toBe(initial)
  fireEvent.change(screen.getByDisplayValue("212"), { target: { value: "60" } })
  screen.getByText(m.order)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByRole("status").textContent).toBe(initial)
})
