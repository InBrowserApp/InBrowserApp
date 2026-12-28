import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { example, blank, calculate } from "./core/gordon"
import GordonGrowthModelCalculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const calc = (patch: Partial<typeof blank> = {}) =>
  calculate({ ...example, ...patch }, "last", "en")
test("grows only the last annual dividend and measures difference relative to price", () => {
  expect(calc().result).toEqual({
    value: "41.60",
    forward: "2.08",
    difference: "+4%",
  })
  expect(
    calculate({ ...example, dividend: "2.08" }, "next", "en").result
  ).toEqual(calc().result)
  expect(calc({ price: "41.60" }).result?.difference).toBe("0%")
  expect(calc({ price: "52" }).result?.difference).toBe("-20%")
})
test("allows zero and declining payouts and handles a very small positive spread", () => {
  expect(calc({ growth: "0", rate: "10", price: "" }).result).toEqual({
    value: "20.00",
    forward: "2.00",
    difference: undefined,
  })
  expect(calc({ growth: "−10", rate: "-1" }).result?.value).toBe("20.00")
  expect(calc({ rate: "4.00000000000001" }).result?.value).toBe(
    "20,800,000,000,000,000.00"
  )
  expect(calc({ dividend: "0.000001" }).result?.forward).toBe("1.04E-6")
  expect(
    calculate({ ...example, dividend: "２，５" }, "last", "de").result?.value
  ).toBe("52,00")
})
test("requires convergent rates, positive amounts and complete local numbers", () => {
  expect(calc({ growth: "9" }).errors.rate).toBe("spread")
  expect(calc({ growth: "10" }).result).toBeUndefined()
  expect(
    calc({ price: "-1", dividend: "0", rate: "-101", growth: "-100" }).errors
  ).toEqual({
    price: "positive",
    dividend: "positive",
    rate: "minimum",
    growth: "minimum",
  })
  expect(
    calc({
      price: "1e3",
      rate: "bad",
      dividend: "1".repeat(49),
      growth: "1".repeat(16),
    }).errors
  ).toEqual({
    price: "invalid",
    rate: "invalid",
    dividend: "invalid",
    growth: "invalid",
  })
  expect(calc({ price: "0" }).result).toMatchObject({
    value: "41.60",
    difference: undefined,
  })
  expect(calc({ dividend: "" }).result).toBeUndefined()
})
test("preserves timing on clear and isolates invalid market prices", () => {
  render(<GordonGrowthModelCalculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("41.60")).toBeTruthy()
  click(m.next)
  expect(screen.getByText("40.00")).toBeTruthy()
  const price = screen.getAllByRole("textbox")[3]!
  fireEvent.change(price, { target: { value: "" } })
  expect(screen.queryByText(m.difference)).toBeNull()
  fireEvent.change(price, { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  expect(screen.getByText("40.00")).toBeTruthy()
  expect(screen.queryByText(m.difference)).toBeNull()
  click(m.clear)
  expect(
    screen.getByRole("button", { name: m.next }).getAttribute("aria-pressed")
  ).toBe("true")
  click(m.example)
  expect(screen.getByText("41.60")).toBeTruthy()
})

test("distinguishes rounded amounts from exact market price matches", () => {
  expect(calc({ rate: "9.00000001", price: "41.60" }).result).toMatchObject({
    value: "≈ 41.60",
    difference: "-2E-7%",
  })
  expect(
    calc({ growth: "0", rate: "10", dividend: "2.0001", price: "20" }).result
      ?.difference
  ).toBe("+0.005%")
})
