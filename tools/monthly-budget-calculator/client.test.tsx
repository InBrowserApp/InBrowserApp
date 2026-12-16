import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { blank, calculate, example } from "./core/budget"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("averages each schedule separately and accounts for savings once", () => {
  expect(calculate(example, "en").result).toMatchObject({
    status: "remaining",
    balance: "1,180.00",
    expenses: "1,770.00",
    income: "3,250.00",
    savings: "300.00",
  })
  const input = blank()
  input.pay.amount = "0"
  input.extra.amount = "0,02"
  input.food = { amount: "0,06", period: "yearly" }
  input.other = { amount: "0,06", period: "yearly" }
  expect(calculate(input, "de").result).toMatchObject({
    status: "balanced",
    balance: "0,00",
    expenses: "0,02",
  })
  input.pay.amount = "١٢٣٫٤٥"
  expect(calculate({ ...blank(), pay: input.pay }, "ar").result).not.toBeNull()
})

test("rejects grouping, negatives, exponent syntax and excess precision", () => {
  const input = blank()
  for (const amount of [
    "1.000",
    "1,234",
    "1e3",
    "-1",
    "1000000000001",
    "1".repeat(33),
    "no",
  ]) {
    input.pay.amount = amount
    expect(calculate(input, "de").errors.has("pay")).toBe(true)
  }
})

test("copies monthly figures, handles a shortfall and clears the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  expect(screen.getByLabelText(m.pay)).toHaveProperty("required", true)
  expect(screen.getAllByText(m.empty).length).toBeGreaterThan(0)
  click(m.example)
  expect(screen.getByText("1,180.00")).toBeTruthy()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    [
      m.summary,
      "Take-home pay — 3,250.00",
      "Rent or mortgage — 1,200.00",
      "Food — 520.00",
      "Insurance — 50.00",
      "Income — 3,250.00",
      "Expenses — 1,770.00",
      "Planned savings — 300.00",
      "Left over — 1,180.00",
    ].join("\n")
  )
  fireEvent.change(screen.getByLabelText("Frequency for Take-home pay"), {
    target: { value: "monthly" },
  })
  expect(screen.getByText(m.shortfall)).toBeTruthy()
  expect(screen.getByText("570.00")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.food), { target: { value: "-2" } })
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  expect(screen.getByText(m.fix)).toBeTruthy()
  expect(screen.queryByText("570.00")).toBeNull()
  click(m.clear)
  expect(screen.getByLabelText(m.pay)).toHaveProperty("value", "")
  expect(screen.getByLabelText("Frequency for Food")).toHaveProperty(
    "value",
    "monthly"
  )
})
