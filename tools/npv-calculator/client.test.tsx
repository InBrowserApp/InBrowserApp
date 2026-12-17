import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import NpvCalculator from "./client"
import m from "./messages/en.json"
import { calculate } from "./core/npv"
afterEach(cleanup)
const solve = (cost: string, rate: string, flows: string, lang = "en") =>
  calculate({ cost, rate, flows }, lang)
test("discounts signed amounts starting one period after the upfront purchase", () => {
  expect(solve("10000", "10", "3000\n4200\n6800").result).toEqual({
    sign: "positive",
    npv: "1,307.29",
    future: "11,307.29",
    rows: [
      { cash: "-10,000.00", present: "-10,000.00" },
      { cash: "3,000.00", present: "2,727.27" },
      { cash: "4,200.00", present: "3,471.07" },
      { cash: "6,800.00", present: "5,108.94" },
    ],
  })
  expect(solve("10", "0", "-20\n0\n12").result?.npv).toBe("-18.00")
  expect(solve("1,20", "10", "0\n1,21", "de").result?.npv).toBe("-0,20")
  expect(solve("0", "100", "0.01\n-0.01").result?.npv).toBe("0.00")
  expect(solve("0.01", "100", "0.01").result?.npv).toBe("-0.01")
  expect(solve("0", "100", "−0.01").result?.npv).toBe("-0.01")
  expect(solve("0", "0", "999999999999.99\n".repeat(360)).result?.npv).toBe(
    "359,999,999,999,996.40"
  )
})
test("flags blank periods and avoids misreading groups and unsupported precision", () => {
  expect(solve("-1", "1000.0001", "1\n\n3").errors).toEqual({
    cost: true,
    rate: true,
    flows: 2,
  })
  for (const value of [
    "1,000",
    "1e3",
    "0.001",
    "1000000000000",
    "9".repeat(33),
  ]) {
    expect(solve(value, "0", value).errors).toEqual({ cost: true, flows: 1 })
  }
  expect(solve("0", "-0.01", "0").errors.rate).toBe(true)
  expect(solve("0", "0.00001", "0").errors.rate).toBe(true)
  expect(solve("0", "1", "1\n".repeat(361)).errors.flows).toBe("limit")
  expect(solve("0", "1", "1".repeat(12001)).errors.flows).toBe("limit")
  expect(solve("", "", "").errors).toEqual({})
})
test("clears stale totals and supports retrying and restoring the example", () => {
  render(<NpvCalculator messages={m} lang="en" />)
  const button = (name: string) => screen.getByRole("button", { name })
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  expect(screen.getByText("1,307.29")).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(button(m.copy)).toHaveProperty("disabled", true)
  change(m.cost, "-1")
  change(m.rate, "-4")
  change(m.flows, "1\n\n-1")
  expect(screen.getAllByRole("alert")).toHaveLength(3)
  expect(screen.queryByText(m.empty)).toBeNull()
  change(m.flows, "1\n".repeat(361))
  expect(screen.getByText(m.limit)).toBeTruthy()
  change(m.cost, "100")
  change(m.rate, "10")
  change(m.flows, "110")
  expect(screen.getByText(m.zero)).toBeTruthy()
  change(m.flows, "80")
  expect(screen.getByText(m.negative)).toBeTruthy()
  fireEvent.click(button(m.clear))
  fireEvent.click(button(m.example))
  expect(screen.getByText(m.positive)).toBeTruthy()
})
