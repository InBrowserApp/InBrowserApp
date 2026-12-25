import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Payback from "./client"
import { calculate, type Plan } from "./core/payback"
import m from "./messages/en.json"
afterEach(cleanup)
const example = {
  cost: "10000",
  rate: "10",
  annual: "4000",
  years: "5",
  flows: "",
}
const fixed = (values: Partial<Plan>) =>
  calculate({ ...example, ...values }, "fixed", "en")
const series = (flows: string, cost = "100", rate = "0", lang = "en") =>
  calculate({ ...example, cost, rate, flows }, "series", lang)

test("uses first recovery, interpolating with the discounted cash flow for that year", () => {
  const result = fixed({}).result!
  expect(result).toMatchObject({
    simple: "2.5",
    discounted: "3.02",
    reversal: false,
  })
  expect(result.rows[3]).toEqual({
    cash: "4,000.00",
    balance: "2,000.00",
    discountBalance: "-52.59",
  })
  expect(fixed({ years: "3" }).result?.discounted).toBeUndefined()
  expect(fixed({ years: "2" }).result?.simple).toBeUndefined()
  expect(series("60\n0\n80").result).toMatchObject({
    simple: "2.5",
    discounted: "2.5",
  })
  expect(series("110", "100", "10").result?.discounted).toBe("1")
})
test("flags later reversals, handles outlays before payback and respects local decimal commas", () => {
  expect(series("-20\n120\n-5\n100").result).toMatchObject({
    simple: "2",
    discounted: "2",
    reversal: true,
  })
  expect(series("110\n-1", "100", "10").result?.reversal).toBe(true)
  expect(series("2,50", "1,25", "0", "de").result?.simple).toBe("0,5")
})
test("does not imply exact recovery at rounded boundaries", () => {
  expect(series("0.01", "0.01", "1").result?.rows[1]?.discountBalance).toBe(
    "< 0.00"
  )
  expect(series("100000").result?.simple).toBe("< 0.01")
  expect(series("1000", "1", "0", "de").result?.simple).toBe("< 0,01")
  expect(series("99\n1000").result?.simple).toBe("> 1")
  expect(series("100.01").result?.simple).toBe("< 1")
  expect(series("100", "100", "0.0001").result?.discounted).toBeUndefined()
})
test("rejects invalid inputs and ignores the other mode", () => {
  expect(
    fixed({ cost: "0", rate: "-1", annual: "0", years: "1.5" }).errors
  ).toEqual({ cost: true, rate: true, annual: true, years: true })
  for (const years of ["101", "-1", "0"])
    expect(fixed({ years }).errors.years).toBe(true)
  for (const annual of ["1e4", "-1", "bad"])
    expect(fixed({ annual }).errors.annual).toBe(true)
  for (const key of ["cost", "rate", "annual", "years"])
    expect(fixed({ [key]: "" }).result).toBeNull()
  expect(series("1\n\n3").errors.flows).toBe(2)
  expect(series("1\n".repeat(101)).errors.flows).toBe("limit")
  expect(series("").result).toBeNull()
  expect(fixed({ flows: "bad" }).result).toBeTruthy()
})
test("switches modes and clears stale values and errors", () => {
  render(<Payback lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  fireEvent.click(button(m.series))
  const change = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.flows), { target: { value } })
  change("20000\n-30000")
  expect(screen.getByText(m.reversal)).toBeTruthy()
  change("20000\n\n3")
  expect(screen.getByRole("alert").textContent).toContain("2")
  expect(button(m.copy)).toHaveProperty("disabled", true)
  fireEvent.click(button(m.fixed))
  expect(screen.getByText("3.02")).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button(m.example))
  expect(screen.getByText("3.02")).toBeTruthy()
})
