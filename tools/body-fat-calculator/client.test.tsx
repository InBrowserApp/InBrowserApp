import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { estimate, measurement } from "./core/body-fat"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

test("estimates both worked examples without rounding density", () => {
  expect(estimate(178, 38, 86)).toBeCloseTo(17.2039245685, 8)
  expect(estimate(165, 33, 72, 98)).toBeCloseTo(26.9170765183, 8)
})
test("rejects invalid logarithms and unusable estimates", () => {
  expect(estimate(170, 40, 40)).toBeNull()
  expect(estimate(170, 40, 41)).toBeNull()
  expect(estimate(130, 15, 190, 210)).toBeNull()
})
test("converts localized decimals without changing the source", () => {
  expect(measurement({ text: "６８，５", unit: "in" }, "cm", "de")).toEqual({
    text: "173,99",
    cm: 173.99,
  })
  expect(measurement({ text: "  ", unit: "cm" }, "cm", "en").cm).toBeUndefined()
  expect(measurement({ text: "150", unit: "in" }, "cm", "en")).toEqual({
    text: "381",
    cm: null,
  })
  for (const text of ["-1", "1e2", "0", "301", "NaN", "-"])
    expect(measurement({ text, unit: "cm" }, "cm", "en").cm).toBeNull()
})
const edit = (element: HTMLElement, value: string) =>
  fireEvent.change(element, { target: { value } })
test("keeps abdomen and waist measurements separate and restores the previous formula", () => {
  render(<Calculator messages={m} lang="en" />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("17.2%")).toBeTruthy()
  fireEvent.click(screen.getByText(m.women))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(screen.getByLabelText(/Waist/)).toHaveProperty("value", "")
  edit(screen.getByLabelText(/Waist/), "72")
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.men))
  expect(screen.getByText("17.2%")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByLabelText(/Height/)).toBe(document.activeElement)
  fireEvent.click(screen.getByText(m.women))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("26.9%")).toBeTruthy()
})
test("changes units repeatedly, edits one value, and recovers from errors", () => {
  render(<Calculator messages={m} lang="en" />)
  fireEvent.click(screen.getByText(m.example))
  const unit = screen.getByRole("combobox")
  const abdomen = screen.getByLabelText(/Abdomen/)
  edit(unit, "in")
  expect(abdomen).toHaveProperty("value", "33.858268")
  expect(screen.getByText("17.2%")).toBeTruthy()
  edit(abdomen, "15")
  expect(screen.getByText(m.check)).toBeTruthy()
  edit(abdomen, "bad")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByText(m.check)).toBeTruthy()
  edit(abdomen, "34")
  edit(unit, "cm")
  expect(abdomen).toHaveProperty("value", "86.36")
  expect(screen.getByText("17.5%")).toBeTruthy()
})

test("catches common unit and decimal slips before offering to copy", () => {
  expect(estimate(70, 15, 34)).toBeNull()
  expect(estimate(178, 38, 8.6)).toBeNull()
  expect(estimate(165, 33, 72, 9.8)).toBeNull()
  render(<Calculator messages={m} lang="en" />)
  fireEvent.click(screen.getByText(m.example))
  edit(screen.getByLabelText(/Neck/), "3.8")
  expect(screen.getByText(m.check)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
})
