import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it } from "vitest"
import CollisionCalculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)

it("updates outcomes, retains custom restitution and restores the example", () => {
  render(<CollisionCalculator lang="en" messages={m} />)
  const mode = screen.getByRole("combobox")
  const choose = (value: string) =>
    fireEvent.change(mode, { target: { value } })
  expect(screen.getByText("4 m/s")).toBeTruthy()
  choose("custom")
  fireEvent.change(screen.getByLabelText(m.e), { target: { value: "1.2" } })
  expect(screen.getByText(m.range)).toBeTruthy()
  choose("stick")
  expect(screen.getAllByText("2 m/s")).toHaveLength(2)
  choose("custom")
  expect(screen.getByText(m.range)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("2.25 J")).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(/Mass 1/))
})
it("withholds results for a widening gap and isolates signed RTL results", () => {
  render(<CollisionCalculator lang="he" messages={m} />)
  const velocity = screen.getByLabelText(/Initial velocity 1/)
  fireEvent.change(velocity, { target: { value: "\u200f-2" } })
  expect((velocity as HTMLInputElement).value).toBe("-2")
  expect(screen.getByText(m.closing)).toBeTruthy()
  fireEvent.change(velocity, { target: { value: "0.00000001" } })
  const velocityText = new Intl.NumberFormat("he", {
    notation: "scientific",
    maximumSignificantDigits: 10,
  }).format(1e-8 / 3)
  expect(screen.getByText(velocityText + " m/s").getAttribute("dir")).toBe(
    "ltr"
  )
})

it("keeps small rebounds and energy differences visible", () => {
  render(<CollisionCalculator lang="en" messages={m} />)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "custom" },
  })
  const coefficient = screen.getByLabelText(m.e)
  fireEvent.change(coefficient, { target: { value: "0.00000000001" } })
  expect(screen.getByText("1.99999999999 m/s")).toBeTruthy()
  expect(screen.getByText("2.00000000002 m/s")).toBeTruthy()
  fireEvent.change(coefficient, { target: { value: "0.99999999999" } })
  expect(screen.getByText("8.99999999994 J")).toBeTruthy()
  fireEvent.change(coefficient, {
    target: { value: "0.0000000000000000000001" },
  })
  expect(screen.getByText("≈ 2 m/s")).toBeTruthy()
  expect(screen.getByText("≈ 2 m/s (v₂ − v₁ ≈ 3E-22 m/s)")).toBeTruthy()
  fireEvent.change(coefficient, {
    target: { value: "0.9999999999999999999999" },
  })
  expect(screen.getByText("≈ 9 J")).toBeTruthy()
  expect(screen.getByText("≈ 9 J (ΔK ≈ −6E-22 J)")).toBeTruthy()
})

it("keeps custom restitution localized when reloading the example", () => {
  render(<CollisionCalculator lang="de" messages={m} />)
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "custom" },
  })
  expect(screen.getByLabelText(m.e)).toHaveProperty("value", "0,5")
  fireEvent.click(screen.getByText(m.clear))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByLabelText(m.e)).toHaveProperty("value", "0,5")
  expect(screen.getByText("2,25 J")).toBeTruthy()
})
