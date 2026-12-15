import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("tries the example, copies both results and recovers from an invalid edit", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} />)
  const field = screen.getByLabelText(m.number)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.example)
  expect(document.activeElement).toBe(field)
  expect(screen.getByText(m.composite)).toBeTruthy()
  expect(screen.getByText("Positive divisors (24)")).toBeTruthy()
  click(m.copyFactors)
  expect(writeText).toHaveBeenCalledWith("2³ × 3² × 5")
  click(m.copyDivisors)
  expect(writeText).toHaveBeenCalledWith(
    "1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30, 36, 40, 45, 60, 72, 90, 120, 180, 360"
  )
  fireEvent.change(field, { target: { value: "0" } })
  expect(screen.getByText(m.invalid)).toBeTruthy()
  expect(screen.queryByText(m.composite)).toBeNull()
  expect(screen.queryByRole("button", { name: m.copyDivisors })).toBeNull()
  fireEvent.change(field, { target: { value: "1" } })
  expect(screen.getByText(m.one)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copyFactors })).toHaveProperty(
    "disabled",
    true
  )
  click(m.clear)
  expect(field).toHaveProperty("value", "")
})
