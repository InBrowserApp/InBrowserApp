import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import LoanToValueCalculator from "./client"
import m from "./messages/en.json"
import { calculate, type Values } from "./core/ltv"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const example = {
  value: "400000",
  first: "300000",
  other: "30000",
  target: "80",
}
function plan(changes: Partial<Values> = {}, lang = "en") {
  return calculate({ ...example, ...changes }, lang)
}
test("separates the first mortgage, combined debt and paydown", () => {
  expect(plan().result).toEqual({
    ltv: "75%",
    cltv: "82.5%",
    total: "330,000.00",
    equity: "70,000.00",
    comparison: {
      target: "80%",
      ceiling: "320,000.00",
      adjustment: "repay",
      amount: "10,000.00",
    },
  })
  expect(plan({ other: "" }).result?.comparison).toMatchObject({
    adjustment: "room",
    amount: "20,000.00",
  })
  expect(
    plan({ first: "0", other: "", target: "0" }).result?.comparison?.adjustment
  ).toBe("met")
  expect(plan({ value: "300000" }).result?.equity).toBe("-30,000.00")
})
test("floors the limit without relying on displayed percentages", () => {
  const r = plan({ value: "1000.01", first: "800.01", other: "" }).result!
  expect(r.cltv).toBe("80%")
  expect(r.comparison).toMatchObject({
    adjustment: "repay",
    ceiling: "800.00",
    amount: "0.01",
  })
  expect(
    plan({ value: "1000000000000", first: ".01", target: "" }).result
  ).toMatchObject({ ltv: "<0.01%", comparison: null })
  expect(
    plan({ value: "0.01", first: "1000000000000", other: "1000000000000" })
      .result?.cltv
  ).toBe("20,000,000,000,000,000%")
})
test("reads localized balances and formats percentages", () => {
  expect(
    plan({ value: "４００．０００，００", first: "300.000,00" }, "de").result
      ?.cltv
  ).toBe("82,5 %")
  expect(plan({ target: "75,25" }, "tr").result?.comparison?.target).toBe(
    "%75,25"
  )
  expect(plan({ first: "३०००००" }, "hi").result?.ltv).toBe("75%")
})
test("validates the property, balances and target independently", () => {
  expect(
    plan({ value: "0", first: "-1", other: "1.111", target: "101" }).errors
  ).toEqual({
    value: "valueError",
    first: "balanceError",
    other: "balanceError",
    target: "targetError",
  })
  for (const value of ["1e6", "1".repeat(33), "1000000000001", "invalid", ""])
    expect(plan({ value }).result).toBeNull()
  expect(plan({ first: "" }).result).toBeNull()
  expect(plan({ other: "-1" }).result).toBeNull()
  expect(plan({ target: "-1" }).result?.equity).toBe("70,000.00")
})
test("disables grouping for targets and formats zero without a sign", () => {
  expect(plan({ target: "0,080" }).errors.target).toBe("targetError")
  expect(plan({ target: "0.080" }, "de").errors.target).toBe("targetError")
  expect(plan({ target: "-0" }).result?.comparison?.target).toBe("0%")
})
test("shows exact target, copies, clears and restores a plan", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<LoanToValueCalculator lang="en" messages={m} />)
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  screen.getByText(m.repay)
  change(m.other, "-2")
  expect(screen.queryByText(m.prompt)).toBeNull()
  screen.getByText(m.balanceError)
  change(m.other, "")
  screen.getByText(m.room)
  change(m.target, "75")
  screen.getByText(m.met)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining(m.met))
  change(m.target, "")
  expect(screen.queryByText(m.met)).toBeNull()
  change(m.target, "101")
  expect(screen.getByRole("alert").textContent).toBe(m.targetError)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  screen.getByText(m.prompt)
  expect(document.activeElement).toBe(screen.getByLabelText(m.value))
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("82.5%")
})
test("isolates copied amounts in RTL", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<LoanToValueCalculator lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206610,000.00\u2069")
  )
})
