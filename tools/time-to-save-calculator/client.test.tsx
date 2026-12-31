import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Client from "./client"
import { example, calculate } from "./core/timeline"
import m from "./messages/en.json"
afterEach(cleanup)
const run = (patch: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)

test("reduces only the last deposit and keeps end-of-month dates anchored", () => {
  expect(run().plan).toEqual({
    date: "2027-06-30",
    periods: 5,
    interest: 0n,
    gap: 130000n,
    last: 10000n,
    total: 130000n,
    balance: 230000n,
  })
  expect(run({ date: "2024-01-31", goal: "1300" }).plan?.date).toBe(
    "2024-02-29"
  )
  expect(run({ goal: "1600" }).plan?.date).toBe("2027-03-31")
  expect(run({ frequency: "weekly" }).plan?.date).toBe("2027-03-07")
  expect(run({ frequency: "biweekly" }).plan?.date).toBe("2027-04-11")
})
test("rounds half cents before deposits and preserves interest over the goal", () => {
  expect(
    run({ goal: "1.01", start: "1", rate: "6", amount: "0" }).plan
  ).toMatchObject({ periods: 1, interest: 1n, last: 0n })
  expect(run({ goal: "1001", rate: "12" }).plan).toMatchObject({
    interest: 1000n,
    last: 0n,
    balance: 101000n,
    total: 0n,
  })
  expect(run({ goal: "1600", rate: "12" }).plan).toMatchObject({
    periods: 2,
    total: 57690n,
    last: 27690n,
    interest: 2310n,
  })
  expect(run({ amount: "0", start: "0.01", rate: "1" }).warning).toBe("stalled")
  expect(run({ goal: "1000", amount: "" }).plan?.periods).toBe(0)
  expect(run({ goal: "5" }).plan?.gap).toBe(0n)
})
test("limits time and dates without rolling past the supported year", () => {
  expect(run({ goal: "1200", start: "", amount: "1" }).plan?.periods).toBe(1200)
  expect(run({ goal: "1200.01", start: "", amount: "1" }).warning).toBe("limit")
  expect(run({ date: "9999-12-31" }).warning).toBe("dateLimit")
  expect(run({ date: "9999-12-31", frequency: "weekly" }).warning).toBe(
    "dateLimit"
  )
})
test("accepts local separators and rejects ambiguous amounts and rates", () => {
  expect(run({ goal: "2.300,00", rate: "0,00" }, "de")).toEqual(run())
  expect(run({ goal: "2 300,00" }, "fr")).toEqual(run())
  expect(run({ goal: "2 300,00" }, "es")).toEqual(run())
  expect(run({ goal: "２３００．００" })).toEqual(run())
  expect(run({ goal: "", amount: "" })).toEqual({ errors: {} })
  expect(run({ amount: "" })).toEqual({ errors: {} })
  expect(
    run({
      goal: "0",
      start: "-1",
      rate: "100.0001",
      amount: "1.111",
      date: "2025-02-29",
    }).errors
  ).toEqual({
    goal: "goalError",
    start: "moneyError",
    rate: "rateError",
    amount: "moneyError",
    date: "dateError",
  })
  expect(
    run({
      goal: "1000000000000",
      rate: "1e1",
      amount: "1".repeat(50),
      start: "abc",
    }).errors
  ).toEqual({
    goal: "moneyError",
    rate: "rateError",
    amount: "moneyError",
    start: "moneyError",
  })
})
test("recalculates, removes stale dates and resets", () => {
  render(<Client lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("Jun 30, 2027")).toBeTruthy()
  change(m.frequency, "biweekly")
  expect(screen.getByText("10 weeks")).toBeTruthy()
  expect(screen.getByText(m.periods)).toBeTruthy()
  change(m.rate, "12")
  change(m.goal, "1001")
  expect(screen.queryByText(m.note)).toBeNull()
  expect(screen.getByText(m.gap)).toBeTruthy()
  change(m.rate, "")
  change(m.goal, "2300")
  change(m.amount, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.moneyError)
  expect(screen.queryByRole("status")).toBeNull()
  change(m.amount, "0")
  expect(screen.getByText(m.stalled)).toBeTruthy()
  change(m.start, "2300")
  expect(screen.getByText(m.reached)).toBeTruthy()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText(m.prompt)).toBeTruthy()
})
