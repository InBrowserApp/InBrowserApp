import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Generator from "./client"
import { calculate } from "./core/offers"
import m from "./messages/en.json"
afterEach(cleanup)
const sample = {
  amount: "10000",
  a_rate: "0",
  a_months: "12",
  a_fee: "200",
  b_rate: "3",
  b_months: "12",
  b_fee: "",
}
test("an upfront fee reverses the rate comparison without changing payments", () => {
  const { result } = calculate(sample, "en")
  expect(result?.a).toEqual({
    monthly: "833.33",
    count: "12",
    last: "833.37",
    interest: "0.00",
    fee: "200.00",
    cost: "200.00",
    total: "10,200.00",
  })
  expect(result?.b.total).toBe("10,163.25")
  expect(result?.monthly).toEqual({ loan: "a", value: "13.61" })
  expect(result?.total).toEqual({ loan: "b", value: "36.75" })
  const same = calculate({ ...sample, a_fee: "163.25" }, "en").result
  expect(same?.total).toBeNull()
  expect(same?.monthly).toEqual(result?.monthly)
})
test("supports localized decimals and actual payment counts", () => {
  const { result } = calculate(
    { ...sample, amount: "0,01", a_fee: "0", b_rate: "6,125" },
    "de"
  )
  expect(result?.b.count).toBe("1")
  expect(result?.b.last).toBe("0,01")
  expect(result?.monthly).toBeNull()
  expect(calculate({ ...sample, amount: "1.000" }, "de").errors.amount).toBe(
    "invalid"
  )
})
test("rejects invalid money, rates and terms before any comparison", () => {
  const { errors, result } = calculate(
    {
      ...sample,
      amount: "0",
      a_rate: "1.12345",
      a_fee: "−2",
      a_months: "1.5",
      b_rate: "101",
      b_fee: "0.009",
      b_months: "601",
    },
    "en"
  )
  expect(result).toBeNull()
  expect(errors).toEqual({
    amount: "amountError",
    a_rate: "rateError",
    a_fee: "feeError",
    a_months: "termError",
    b_rate: "rateError",
    b_fee: "feeError",
    b_months: "termError",
  })
  expect(calculate({ ...sample, amount: "1e4" }, "en").errors.amount).toBe(
    "invalid"
  )
})
test("clears stale results and handles equal offers", () => {
  render(<Generator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.example))
  screen.getByText("10,163.25")
  const input = screen.getByLabelText(m.amount)
  fireEvent.change(input, { target: { value: "oops" } })
  screen.getByText(m.invalid)
  expect(screen.queryByRole("table")).toBeNull()
  fireEvent.change(input, { target: { value: "10000" } })
  fireEvent.change(screen.getAllByLabelText(m.rate)[1]!, {
    target: { value: "0" },
  })
  fireEvent.change(screen.getAllByLabelText(m.fee)[0]!, {
    target: { value: "" },
  })
  expect(screen.getAllByText(m.equal)).toHaveLength(2)
  fireEvent.click(button(m.clear))
  expect(document.activeElement).toBe(input)
  screen.getByText(m.empty)
})

test("removes pasted direction controls while preserving Arabic numerals", () => {
  render(<Generator lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  const amount = screen.getByLabelText(m.amount)
  fireEvent.change(amount, { target: { value: "\u202e12345" } })
  expect(amount).toHaveProperty("value", "12345")
  fireEvent.change(amount, { target: { value: "\u2066١٢٣٤٥\u2069" } })
  expect(amount).toHaveProperty("value", "١٢٣٤٥")
  screen.getByRole("table")
})
