import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import XirrCalculator from "./client"
import m from "./messages/en.json"

afterEach(cleanup)
test("clears stale results, identifies invalid rows and restores the example", () => {
  render(<XirrCalculator lang="en" messages={m} />)
  const area = screen.getByLabelText(m.flows)
  expect(screen.getByText("12.0487%")).toBeTruthy()
  fireEvent.change(area, { target: { value: "2025-02-28 -1\n2025-02-29 1" } })
  expect(screen.getByRole("alert").textContent).toBe(
    m.lineError.replace("{line}", "2")
  )
  expect(screen.queryByText("12.0487%")).toBeNull()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("12.0487%")).toBeTruthy()
})
