import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { blank, example, calculate } from "./core/rent"
import m from "./messages/en.json"
afterEach(cleanup)

test("annualizes scheduled rent and uses the full acquisition cost only for net yield", () => {
  const expected = {
    gross: "7.50%",
    net: "5.40%",
    scheduled: "18,000.00",
    loss: "900.00",
    collected: "17,100.00",
    expenses: "3,600.00",
    income: "13,500.00",
    cost: "250,000.00",
  }
  expect(calculate(example, "monthly", "en").result).toEqual(expected)
  expect(
    calculate({ ...blank, price: "20000", rent: "1" }, "annual", "en").result
      ?.gross
  ).toBe("0.01%")
  expect(
    calculate({ ...example, rent: "18000" }, "annual", "en").result
  ).toEqual(expected)
  expect(
    calculate({ ...blank, price: "104000", rent: "100" }, "weekly", "en").result
  ).toMatchObject({ gross: "5.00%", net: "5.00%" })
})
test("rounds vacancy half up once and preserves tiny losses", () => {
  const data = {
    ...blank,
    price: "240000",
    rent: "0.01",
    vacancy: "50",
    expenses: "0.01",
  }
  expect(calculate(data, "annual", "en").result).toMatchObject({
    loss: "0.01",
    collected: "0.00",
    income: "-0.01",
    net: "-0.0000042%",
  })
  expect(
    calculate({ ...example, vacancy: "100" }, "monthly", "en").result?.net
  ).toBe("-1.44%")
  expect(
    calculate({ ...example, rent: "0" }, "monthly", "en").result?.gross
  ).toBe("0.00%")
})
test("accepts local decimals and rejects ambiguous amounts, exponents and invalid rates", () => {
  expect(
    calculate({ ...example, fees: "0,50" }, "monthly", "de").result?.cost
  ).toBe("240.000,50")
  expect(
    calculate({ ...example, rent: "١٢٣٤٫٥٦" }, "monthly", "ar").errors.size
  ).toBe(0)
  const invalid = {
    price: "0",
    fees: "-1",
    rent: "1.000",
    vacancy: "100,01",
    expenses: "1e5",
  }
  expect(calculate(invalid, "monthly", "de").errors).toEqual(
    new Set(Object.keys(blank))
  )
  expect(
    calculate({ ...example, rent: "1".repeat(33) }, "monthly", "en").result
  ).toBeNull()
})
test("clears invalid results and restores the monthly example", () => {
  render(<Client lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  expect(screen.getByText("5.40%")).toBeTruthy()
  fill(m.period, "annual")
  fill(m.rent, "\u202e18000")
  expect(screen.getByLabelText(m.rent)).toHaveProperty("value", "18000")
  expect(screen.getByText("5.40%")).toBeTruthy()
  for (const [name, error] of [
    [m.price, m.priceError],
    [m.vacancy, m.vacancyError],
    [m.fees, m.invalid],
  ] as const) {
    fill(name, "-1")
    expect(screen.getByText(error)).toBeTruthy()
  }
  expect(screen.queryByText("5.40%")).toBeNull()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.clear))
  expect(screen.getByLabelText(m.period)).toHaveProperty("value", "monthly")
  expect(screen.getByLabelText(m.price)).toBe(document.activeElement)
})
