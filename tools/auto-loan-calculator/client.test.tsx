import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate } from "./core/auto"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
const input = {
  price: "30000",
  down: "3000",
  rate: "6",
  months: "60",
  fees: "1500",
  trade: "8000",
  payoff: "10000",
}
test("adds the old car shortfall once and adjusts the final payment", () => {
  expect(calculate(input, "en")).toMatchObject({
    rollover: true,
    cash: false,
    result: {
      monthly: "589.65",
      equity: "-2,000.00",
      loan: "30,500.00",
      last: "589.64",
      interest: "4,878.99",
      total: "35,378.99",
    },
  })
  expect(
    calculate(
      {
        ...input,
        down: "",
        fees: "",
        payoff: "",
        trade: "",
        price: "100",
        rate: "0",
        months: "3",
      },
      "de"
    ).result
  ).toMatchObject({ monthly: "33,33", last: "33,34", interest: "0,00" })
  expect(
    calculate({ ...input, rate: "0", trade: "25000", payoff: "5000" }, "en")
      .result?.loan
  ).toBe("8,500.00")
})
test("rejects invalid amounts, terms and ambiguous grouping", () => {
  expect(
    calculate(
      {
        ...input,
        price: "0",
        months: "1.5",
        rate: "100.01",
        payoff: "-1",
        fees: "1.001",
        trade: "1e3",
        down: "1000000000001",
      },
      "en"
    ).errors
  ).toEqual({
    price: "positive",
    months: "termError",
    rate: "rateError",
    payoff: "amountError",
    fees: "amountError",
    trade: "invalid",
    down: "amountError",
  })
  expect(
    calculate(
      { ...input, down: "1.000", rate: "6,5", trade: "1".repeat(33) },
      "de"
    ).errors
  ).toEqual({ down: "invalid", trade: "invalid" })
  expect(
    calculate({ ...input, rate: "-1", months: "0" }, "en").result
  ).toBeNull()
  expect(
    calculate({ ...input, rate: "0.00001", months: "241" }, "en").result
  ).toBeNull()
  expect(calculate({ ...input, months: "" }, "en").result).toBeNull()
  expect(calculate({ ...input, rate: "" }, "en").result).toBeNull()
})
test("warns on rollover, supports a cash purchase and resets the estimate", () => {
  render(<Calculator messages={m} lang="en" />)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByText(m.rollover)).toBeTruthy()
  const down = screen.getByLabelText(m.down)
  fireEvent.change(down, { target: { value: "33500" } })
  expect(screen.getByText(m.cash)).toBeTruthy()
  fireEvent.change(down, { target: { value: "-1" } })
  expect(screen.getByRole("alert").textContent).toBe(m.amountError)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  expect(screen.getByText("589.65")).toBeTruthy()
})

test("identifies cash purchases before rate entry and reports the actual payoff month", () => {
  const purchase = {
    ...input,
    down: "",
    fees: "",
    trade: "",
    payoff: "",
    months: "",
    rate: "",
  }
  expect(calculate({ ...purchase, down: "30000" }, "en")).toMatchObject({
    cash: true,
    result: { payments: "0" },
  })
  expect(
    calculate({ ...purchase, months: "240", rate: "100" }, "en").result
      ?.payments
  ).toBe("157")
})
