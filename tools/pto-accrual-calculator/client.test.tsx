import { afterEach, it, expect } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

it("updates the plan, reports a shortfall and restores the example", () => {
  render(<Calculator lang="en" messages={m} />)
  const fill = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  const result = screen.getByRole("status")
  expect(result.textContent).toContain("5.5")
  fill(m.leave, "0")
  expect(screen.queryByText(m.remaining)).toBeNull()
  fill(m.leave, "40")
  fill(m.next, "2024-01-31")
  fill(m.target, "2024-02-29")
  fill(m.period, "monthly")
  expect(screen.getByText(m.short).nextElementSibling?.textContent).toBe("8")
  expect(screen.getByText(m.enough).nextElementSibling?.textContent).toBe(
    "Apr 30, 2024"
  )
  fill(m.rate, "")
  expect(screen.getByText(m.hoursError)).toBeTruthy()
  expect(result.textContent).toContain(m.empty)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByText(m.remaining).nextElementSibling?.textContent).toBe(
    "4"
  )
})
