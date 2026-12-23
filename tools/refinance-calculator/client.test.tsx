import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, test, expect } from "vitest"
import Calculator from "./client"
import { calculate, type InputValues } from "./core/refinance"
import m from "./messages/en.json"

afterEach(cleanup)
const base = {
  amount: "200000",
  current_rate: "6.5",
  new_rate: "5.5",
  remaining: "240",
  term: "360",
  fee: "4000",
  horizon: "60",
}
function compare(values: Partial<InputValues> = {}, lang = "en") {
  return calculate({ ...base, ...values }, lang)
}
test("charges the outstanding balance on sale and recognizes a reversal after extending the term", () => {
  expect(compare().result).toMatchObject({
    at: "3,591.11",
    lifetime: "-54,932.61",
    breakEven: 27,
    current: {
      payment: "1,491.15",
      balance: "171,178.00",
      interest: "60,647.00",
    },
    new: { payment: "1,135.58", balance: "184,921.09", interest: "53,055.89" },
  })
  expect(compare({ horizon: "600" }).result).toMatchObject({
    at: "-54,932.61",
    current: { balance: "0.00" },
    new: { balance: "0.00" },
  })
  expect(
    compare({ current_rate: "6,5", new_rate: "5,5" }, "de").result?.at
  ).toBe("3.591,11")
})
test("handles exact fee recovery, no savings and earlier payoff", () => {
  const loan = {
    amount: "1200",
    current_rate: "10",
    remaining: "3",
    new_rate: "0",
    term: "1",
    horizon: "1",
  }
  expect(compare({ ...loan, fee: "10" }).result).toMatchObject({
    at: "0.00",
    breakEven: 1,
  })
  expect(compare({ ...loan, fee: "11" }).result?.breakEven).toBe(2)
  expect(compare({ ...loan, fee: "" }).result?.breakEven).toBe(0)
  expect(
    compare({ ...loan, current_rate: "0", fee: "5" }).result
  ).toMatchObject({ at: "-5.00", breakEven: null })
  expect(
    compare({
      amount: "228582.97",
      current_rate: "1.9",
      new_rate: "7.609",
      remaining: "355",
      term: "142",
      fee: "7759.75",
      horizon: "158",
    }).result?.lifetime
  ).toBe("-56,179.22")
})
test("validates all fields without coercing incomplete entries", () => {
  for (const key of [
    "remaining",
    "term",
    "horizon",
    "current_rate",
    "new_rate",
    "amount",
  ]) {
    expect(compare({ [key]: "" })).toEqual({ errors: {}, result: null })
  }
  for (const key of ["amount", "fee"])
    for (const value of ["-1", "0.001", "1000000000001"]) {
      expect(compare({ [key]: value }).errors).toEqual({ [key]: key + "Error" })
    }
  for (const value of ["-1", "100.01", "0.00001"])
    expect(compare({ current_rate: value }).errors.current_rate).toBe(
      "rateError"
    )
  for (const value of ["0", "1.5", "601"])
    expect(compare({ term: value }).errors.term).toBe("termError")
  for (const value of ["1e1", "x", "3".repeat(33)])
    expect(compare({ amount: value }).errors.amount).toBe("invalid")
  expect(compare({ amount: "0" }).errors.amount).toBe("amountError")
})
test("updates the break-even label and removes stale results on clear", () => {
  render(<Calculator messages={m} lang="en" />)
  const fees = screen.getByLabelText(m.fee)
  fireEvent.change(fees, { target: { value: "" } })
  expect(screen.getByText(m.now)).toBeTruthy()
  fireEvent.change(fees, { target: { value: "99999999" } })
  expect(screen.getByText(m.never)).toBeTruthy()
  fireEvent.change(fees, { target: { value: "-4" } })
  expect(screen.getByRole("alert").textContent).toBe(m.feeError)
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("3,591.11")).toBeTruthy()
})

test("links the term error and restores copying after correction", () => {
  render(<Calculator messages={m} lang="en" />)
  const term = screen.getByLabelText(m.term)
  const copy = () =>
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy })
  fireEvent.change(term, { target: { value: "601" } })
  const error = screen.getByRole("alert")
  expect(error.textContent).toBe(m.termError)
  expect(term.getAttribute("aria-describedby")).toBe(error.id)
  expect(copy().disabled).toBe(true)
  fireEvent.change(term, { target: { value: "240" } })
  expect(term.hasAttribute("aria-describedby")).toBe(false)
  expect(copy().disabled).toBe(false)
})
