import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { example, calculate, read } from "./core/cost"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("compares a bag to a case and rounds only the pack count upward", () => {
  const daily = read("200", "en").value
  const a = calculate(example.a, "en", daily).values!
  expect(
    [a.total, a.per, a.day, a.month, a.days, a.packs, a.spend].map(String)
  ).toEqual(["7200", "5", "1", "30", "36", "1", "36"])
  const b = calculate(example.b, "en", daily).values!
  expect(
    [b.total, b.per, b.day, b.month, b.days, b.packs, b.spend].map(String)
  ).toEqual(["1200", "10", "2", "60", "6", "5", "60"])
  expect(
    calculate(
      example.b,
      "en",
      read("200.0001", "en").value
    ).values?.packs?.toString()
  ).toBe("6")
})
test("reads label units and localized decimals", () => {
  for (const [unit, size] of [
    ["lb", "1"],
    ["oz", "16"],
  ] as const)
    expect(
      calculate(
        { ...example.a, size, unit, energy: "100", basis: "100g" },
        "en"
      ).values?.total.toString()
    ).toBe("453.59237")
  expect(
    calculate(
      { ...example.a, size: "２，５", unit: "g", energy: "1.000" },
      "de"
    ).values?.total.toString()
  ).toBe("2.5")
  for (const raw of ["-1", "1e4", "1.00001", "9".repeat(21), "0", "1,2"])
    expect(read(raw, "en").error).toBe("positive")
  expect(read("1.5", "en", true).error).toBe("integer")
})
test("updates daily costs, hides invalid results, and accepts one food", () => {
  render(<Calculator messages={m} lang="en" />)
  const button = (name: string) => screen.getByRole("button", { name })
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  fireEvent.click(button(m.example))
  expect(screen.getByText(m.note)).toBeTruthy()
  change(m.daily, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.month)).toBeNull()
  change(m.daily, "")
  expect(screen.getByText(m.prompt)).toBeTruthy()
  change(m.b + " · " + m.size, "1.5")
  expect(screen.getByRole("alert").textContent).toBe(m.integer)
  expect(button(m.copy).hasAttribute("disabled")).toBe(true)
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.a + " · " + m.unit, "g")
  change(m.a + " · " + m.basis, "100g")
  change(m.a + " · " + m.size, "2000")
  change(m.a + " · " + m.price, "0.01")
  change(m.a + " · " + m.energy, "360")
  expect(screen.getByText("0.00139")).toBeTruthy()
  expect(button(m.copy).hasAttribute("disabled")).toBe(false)
})
