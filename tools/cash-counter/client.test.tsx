import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import Counter from "./client"
import { calculate, currencies, defaults, type Currency } from "./core/money"
import m from "./messages/en.json"
afterEach(cleanup)

test("reconciles notes and coins in integer minor units", () => {
  const money = calculate(
    "USD",
    { notes20: "3", notes5: "2", "coins0.25": "6", expected: "72" },
    "en"
  )
  expect(money.groups.map((g) => g.total)).toEqual([7000, 150])
  expect(money.total).toBe(7150)
  expect(money.difference).toBe(-50)
  expect(
    calculate(
      "USD",
      { notes1: "3", coins1: "4", "coins0.01": "30", expected: "7,30" },
      "de"
    ).difference
  ).toBe(0)
  expect(
    calculate("SAR", { notes5: "٣", expected: "١٤٫٥" }, "ar").difference
  ).toBe(50)
  expect(
    calculate("INR", { notes100: "१,०००", expected: "1,00,000.00" }, "hi")
      .difference
  ).toBe(0)
  expect(
    calculate("JPY", { coins1: "1", expected: "0" }, "ja").difference
  ).toBe(1)
  expect(calculate("USD", {}, "en").expected).toBeUndefined()
})
test("does not produce partial totals or round invalid inputs", () => {
  for (const notes5 of ["-1", "2.5", "abc", "1e3", "1,000,000"]) {
    const result = calculate(
      "USD",
      { notes5, coins1: "2", expected: "5" },
      "en"
    )
    expect(result.groups.map((g) => g.total)).toEqual([null, 200])
    expect(result.total).toBeNull()
    expect(result.difference).toBeUndefined()
  }
  for (const expected of ["-2", "$5", "0.005", "10000000000000", "1e2"])
    expect(calculate("USD", { expected }, "en").expected).toBeNull()
  expect(calculate("JPY", { expected: "500.1" }, "ja").expected).toBeNull()
})
test("all currency tables have unique rows and safe minor-unit sums at the count limit", () => {
  for (const c of Object.values(defaults)) expect(currencies[c]).toBeDefined()
  for (const code of Object.keys(currencies) as Currency[]) {
    const keys = calculate(code, {}, "en").groups.flatMap((g) =>
      g.rows.map((r) => r.key)
    )
    expect(new Set(keys).size).toBe(keys.length)
    const full = calculate(
      code,
      Object.fromEntries(keys.map((k) => [k, "999999"])),
      "en"
    )
    expect(Number.isSafeInteger(full.total)).toBe(true)
    expect(full.total).toBeGreaterThan(0)
  }
})
test("keeps currency counts separate and clears only the current one", () => {
  render(<Counter messages={m} lang="en" />)
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  fill("Banknotes 20 Quantity", "3")
  fill("Coins 0.25 Quantity", "6")
  fill(m.expected, "60")
  expect(screen.getByText("Over 1.50")).toBeTruthy()
  fill(m.currency, "JPY")
  fill("Coins 100 Quantity", "5")
  fill(m.expected, "500")
  expect(screen.getByText(m.match)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  fireEvent.click(screen.getByRole("button", { name: m.undo }))
  expect(screen.getByText(m.match)).toBeTruthy()
  fill("Coins 100 Quantity", "0")
  expect(screen.getByText("Short 500")).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    false
  )
  fill(m.currency, "USD")
  expect(screen.getByText("Over 1.50")).toBeTruthy()
  fill("Banknotes 20 Quantity", "2.3")
  expect(screen.getByRole("alert").textContent).toBe(
    m.countError.replace("{max}", "999,999")
  )
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
})
