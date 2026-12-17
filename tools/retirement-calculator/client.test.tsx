import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, type Inputs } from "./core/retirement"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example: Inputs = {
  years: "20",
  saved: "60000",
  deposit: "2000",
  before: "0",
  retired: "25",
  after: "0",
  income: "1200",
  spending: "3000",
}
const plan = (edits: Partial<Inputs> = {}, lang = "en") =>
  calculate({ ...example, ...edits }, lang)
test("funds 25 years of month-end withdrawals and rounds required savings up", () => {
  expect(plan().result).toEqual({
    balance: "540,000.00",
    target: "540,000.00",
    status: "matched",
    difference: "0.00",
    withdrawal: "1,800.00",
    supported: "3,000.00",
    required: "2,000.00",
  })
  expect(plan({ saved: "59999.99" }).result?.required).toBe("2,000.01")
  expect(plan({ income: "3500" }).result).toMatchObject({
    status: "surplus",
    target: "0.00",
    required: "0.00",
    withdrawal: "0.00",
    supported: "5,300.00",
  })
})
test("converts effective annual returns and handles immediate retirement", () => {
  expect(
    plan({ before: "−10", years: "1", saved: "100000", deposit: "0" }).result
      ?.balance
  ).toBe("90,000.00")
  expect(plan({ years: "1", deposit: "0", before: "4" }).result?.balance).toBe(
    "62,400.00"
  )
  expect(
    plan({ years: "0", before: "oops", deposit: "-1", after: "2" }).result
  ).toMatchObject({ status: "gap", required: null, balance: "60,000.00" })
  expect(plan({ years: "0", after: "-2" }).result?.target).not.toBe(
    "540,000.00"
  )
  expect(plan({ saved: "60000,25", after: "0,00" }, "de").result?.balance).toBe(
    "540.000,25"
  )
})
test("rejects invalid visible fields and distinguishes incomplete estimates", () => {
  expect(
    plan({
      years: "0.5",
      retired: "0",
      deposit: "1e3",
      before: "-10.01",
      after: "20.01",
      income: "1.234",
      saved: "1000000000000",
      spending: "-1",
    }).errors
  ).toEqual({
    years: "yearsError",
    retired: "retiredError",
    deposit: "amountError",
    before: "rateError",
    after: "rateError",
    income: "amountError",
    saved: "amountError",
    spending: "amountError",
  })
  expect(
    plan({ retired: "81", before: "1.005", years: "-1" }).result
  ).toBeNull()
  expect(
    plan({ years: "", saved: "1".repeat(33), before: "x" }).errors
  ).toEqual({ saved: "amountError", before: "rateError" })
  expect(plan({ income: " " }).result).toBeNull()
})
test("copies the current estimate, omits future deposits for retirees and recovers from clear", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const enter = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  enter(m.before, "30")
  expect(screen.getByRole("alert").textContent).toBe(m.rateError)
  expect(screen.queryAllByRole("definition")).toHaveLength(0)
  enter(m.years, "0")
  expect(screen.queryByLabelText(m.before)).toBeNull()
  expect(screen.queryByText(m.required)).toBeNull()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Projected savings — 50,000.00")
  )
  enter(m.years, "25")
  expect(screen.getByLabelText(m.before)).toHaveProperty("value", "30")
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.years))
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText(m.required)).toBeTruthy()
  enter(m.income, "3000")
  enter(m.saved, "0")
  enter(m.deposit, "0")
  expect(screen.getByText(m.matched)).toBeTruthy()
})

test("does not add a cent when each deposit funds a withdrawal exactly one year later", () => {
  for (const rate of [-5, 0, 5, 20]) {
    const data = {
      years: "1",
      retired: "1",
      saved: "0",
      income: "0",
      deposit: "800",
      before: String(rate),
      after: String(rate),
    }
    const payment = 800 + rate * 8
    expect(plan({ ...data, spending: String(payment) }).result).toMatchObject({
      required: "800.00",
      status: "matched",
    })
    expect(
      plan({ ...data, spending: String(payment + 0.01) }).result?.required
    ).toBe(rate < 0 ? "800.02" : "800.01")
  }
})
