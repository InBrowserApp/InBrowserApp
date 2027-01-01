import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import { afterEach, it, expect } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example } from "./core/dry"
afterEach(cleanup)
it("compares foods and distinguishes zero from missing values", () => {
  expect(calculate(example.a, "en").values).toEqual({
    dry: 20,
    protein: 50,
    fat: 20,
    fiber: 5,
  })
  expect(calculate(example.b, "en").values.protein).toBe(30)
  expect(
    calculate({ moisture: "０", fiber: "0", fat: "３，５" }, "de").values
  ).toEqual({ dry: 100, fiber: 0, fat: 3.5 })
  expect(
    calculate({ moisture: "๗๐", protein: "10" }, "th").values.protein
  ).toBe(33.3333)
  expect(
    calculate({ moisture: "99.9999", calcium: "0.0001" }, "en").values.calcium
  ).toBe(100)
})
it("checks incompatible values and avoids counting minerals twice", () => {
  const input = {
    moisture: "75",
    protein: "20",
    ash: "5",
    calcium: "1",
    phosphorus: "2",
  }
  expect(calculate(input, "en").warning).toBe(false)
  expect(calculate({ ...input, fiber: "1" }, "en").warning).toBe(true)
  for (const moisture of ["100", "-1", "4.11111", "x".repeat(21)])
    expect(calculate({ moisture }, "en").errors.moisture).toBe("waterError")
  expect(calculate({ protein: "1" }, "en").errors.moisture).toBe("missing")
  expect(
    calculate({ moisture: "30", protein: "101", fat: "75" }, "en").errors
  ).toEqual({ protein: "invalid", fat: "exceeds" })
})
it("updates each food independently, clears and reloads the example", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const water = screen.getByLabelText("Food A · Moisture (%)")
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(water, { target: { value: "100" } })
  expect(screen.queryByText(m.empty)).toBeNull()
  fireEvent.click(button(m.clear))
  fireEvent.click(button(m.example))
  expect(screen.getByText("50%")).toBeTruthy()
  fireEvent.change(water, { target: { value: "89" } })
  expect(screen.getByText("Food A · " + m.sum)).toBeTruthy()
  fireEvent.change(water, { target: { value: "100" } })
  expect(screen.getByRole("alert").textContent).toContain(m.waterError)
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  expect(screen.getByText("30%")).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(water)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(water, { target: { value: "80" } })
  expect(screen.getByText("20%")).toBeTruthy()
  fireEvent.click(button(m.clear))
  fireEvent.click(button(m.example))
  expect(screen.getByText("50%")).toBeTruthy()
})
