import { test, expect } from "vitest"
import { fireEvent, render, screen } from "@testing-library/react"
import { calculate, blank, example, display } from "./core/cash"
import Client from "./client"
import m from "./messages/en.json"
test("finds the smallest cent rent that reaches the target after vacancy", () => {
  const r = calculate(example, "en").result!
  expect(
    [r.invested, r.monthly, r.annual, r.rate, r.required].map(String)
  ).toEqual(["60000", "400", "4800", "0.08", "2105.27"])
  const rate = (rent: string) =>
    calculate({ ...example, rent }, "en").result!.rate
  expect(rate("2105.26").lt("0.10")).toBe(true)
  expect(rate("2105.27").gte("0.10")).toBe(true)
  expect(
    calculate({ ...example, vacancy: "0" }, "en").result!.required?.toString()
  ).toBe("2000")
})
test("handles cash purchases, vacancy, tiny losses and localized inputs", () => {
  const p = { ...blank, cash: "０", fees: "100000", rent: "0", vacancy: "100" }
  expect(calculate(p, "en").result!.required?.toString()).toBe("0")
  expect(calculate({ ...p, expenses: "1" }, "en").result!.required).toBeNull()
  const loss = calculate(
    { ...p, rent: "0,01", expenses: "0,01", vacancy: "0,01" },
    "fr"
  ).result!
  expect(display(loss.rate, "en", true)).toMatch(/^-0\.0+\d+%/)
  expect(display(loss.monthly, "en")).toBe("-0.000001")
  expect(
    calculate(
      {
        ...example,
        cash: "1e2",
        fees: "-1",
        vacancy: "100.1",
        target: "0.001",
      },
      "en"
    ).errors
  ).toEqual({
    cash: "invalid",
    fees: "invalid",
    vacancy: "range",
    target: "invalid",
  })
  for (const l of ["ar", "th"])
    expect(calculate(example, l).result?.rate.toString()).toBe("0.08")
})
test("shows losses, invalid amounts, impossible targets and reset actions", () => {
  render(<Client lang="en" messages={m} />)
  const set = (k: "rent" | "cash" | "fees" | "vacancy", value: string) =>
    fireEvent.change(screen.getByLabelText(m[k]), { target: { value } })
  expect(screen.getByText("8.00%")).toBeTruthy()
  set("cash", "")
  expect(screen.getByText(m.missing)).toBeTruthy()
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  set("cash", "0")
  expect(screen.getByText("48.00%")).toBeTruthy()
  set("cash", "50000")
  set("rent", "2105.26")
  expect(screen.getByText("< 10.00%")).toBeTruthy()
  set("rent", "2105.27")
  expect(screen.getByText("10.00%")).toBeTruthy()
  set("rent", "0")
  expect(screen.getByText("-30.00%")).toBeTruthy()
  set("vacancy", "100")
  expect(screen.getByText(m.unreachable)).toBeTruthy()
  set("cash", "0")
  set("fees", "")
  expect(screen.getByText(m.zero)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.missing)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("2,105.27")).toBeTruthy()
})
