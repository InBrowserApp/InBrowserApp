import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { test, expect, afterEach, vi } from "vitest"
import { compare, example } from "./core/compare"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
test("separates payment relief from savings including upfront fees", () => {
  const { debts, offer } = example
  expect(compare(debts, offer, "en").result).toEqual({
    principal: 500000n,
    term: 36,
    status: "extra",
    difference: 12187n,
    warning: true,
    current: {
      first: 25000n,
      last: 14352n,
      months: 24,
      fee: 0n,
      interest: 83621n,
      total: 583621n,
    },
    newLoan: {
      first: 16134n,
      last: 16118n,
      months: 36,
      fee: 15000n,
      interest: 80808n,
      total: 595808n,
    },
  })
  expect(compare(debts, { ...offer, term: "24" }, "en").result).toMatchObject({
    status: "saved",
    difference: 14879n,
    warning: false,
  })
})
test("caps first payments, combines final payments in the same month and handles zero interest", () => {
  const debt = { balance: "1,50", rate: "0", payment: "20" }
  expect(
    compare([debt, debt], { rate: "0", term: "1", fee: "" }, "de").result
  ).toMatchObject({
    status: "same",
    current: { first: 300n, last: 300n, months: 1 },
    newLoan: { first: 300n, last: 300n, months: 1 },
  })
})
test("flags invalid offers, insufficient payments and long payoff horizons", () => {
  const debt = { balance: "100", rate: "12", payment: "1" }
  const rows = [
    debt,
    { ...debt, rate: "0", payment: "0.01" },
    { balance: "0", rate: "101", payment: "9.001" },
    { balance: "", rate: "1e2", payment: "x" },
  ]
  const { accounts, errors, result } = compare(
    rows,
    { rate: "0.00001", term: "601", fee: "-1" },
    "en"
  )
  expect(result).toBeUndefined()
  expect(errors).toEqual({
    term: "termError",
    fee: "feeError",
    rate: "rateError",
  })
  expect(accounts.map((a) => a.errors)).toEqual([
    { payment: "tooLow" },
    { payment: "tooLong" },
    { balance: "amountError", rate: "rateError", payment: "amountError" },
    { rate: "rateError", payment: "amountError" },
  ])
  expect(
    compare(example.debts, { rate: "", term: "", fee: "1".repeat(40) }, "en")
      .errors.fee
  ).toBe("feeError")
})
test("edits, copies, adds and removes debts, and drops stale results", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (s: string) =>
    fireEvent.click(screen.getByRole("button", { name: s }))
  expect(screen.getByText(m.warning)).toBeTruthy()
  click(m.copy)
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("Extra cost · 121.87")
  fireEvent.change(screen.getByLabelText(/Term in|Term \(months/), {
    target: { value: "24" },
  })
  expect(screen.getByText("148.79")).toBeTruthy()
  click(m.add)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(screen.getByLabelText("Debt 3 · Balance"), {
    target: { value: "-1" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.amountError)
  click("Remove debt 3")
  expect(screen.getByText(m.saved)).toBeTruthy()
  click(m.clear)
  expect(screen.queryByRole("table")).toBeNull()
  click(m.example)
  expect(screen.getByText(m.extra)).toBeTruthy()
})
test("keeps RTL numbers in reading order", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain("\u2066121.87\u2069")
})
test("explains and copies an earlier payoff caused by cent rounding", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const inputs = screen.getAllByRole("textbox")
  fireEvent.change(inputs[6]!, { target: { value: "100" } })
  fireEvent.change(inputs[7]!, { target: { value: "600" } })
  const note = m.early.replace("{n}", "600")
  expect(screen.getByText(note)).toBeTruthy()
  expect(screen.getByText("130")).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  expect(await screen.findByText(m.copied)).toBeTruthy()
  expect(write.mock.calls[0]![0]).toContain(note)
  fireEvent.change(inputs[0]!, { target: { value: "1000000000" } })
  fireEvent.change(inputs[2]!, { target: { value: "1000000000" } })
  expect(screen.getByText("1,000,002,000.00")).toBeTruthy()
})
