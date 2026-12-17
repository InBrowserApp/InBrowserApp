import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import StockProfitCalculator from "./client"
import { calculate } from "./core/stock"
import m from "./messages/en.json"

afterEach(cleanup)
const row = { shares: "3", price: "1", fee: "" }
const sale = { sell: "2", sellFee: "1" }
test("rounds the minimum sale price up but uses the full cost for profit", () => {
  expect(calculate([row], sale, "en").result).toEqual({
    total: "3",
    cost: "3.00",
    average: "1.00",
    even: "1.333334",
    net: "5.00",
    profit: "2.00",
    return: "66.67%",
  })
  const buy = { shares: "0,125", price: "10,20", fee: "0,025" }
  expect(
    calculate([buy], { sell: "10,4", sellFee: "" }, "de").result
  ).toMatchObject({ profit: "0,00", average: "10,40", even: "10,40" })
  expect(calculate([row], { sell: "0", sellFee: "" }, "en").result.return).toBe(
    "-100.00%"
  )
  expect(
    calculate(
      [{ ...row, price: "100000" }],
      { sell: "99999.99", sellFee: "" },
      "en"
    ).result.return
  ).toBe("-1.00E-5%")
})

test("retains exact totals for large and fractional trades", () => {
  const tiny = "0.000001",
    large = "999999999999.999999"
  const { result } = calculate(
    [{ shares: large, price: large, fee: tiny }],
    { sell: large, sellFee: tiny },
    "en"
  )
  expect(result.profit).toBe("-0.000002")
  expect(result.cost).toBe("999,999,999,999,999,998,000,000.000001000001")
  expect(
    calculate(
      [{ shares: tiny, price: tiny, fee: "" }],
      { sell: "", sellFee: "" },
      "en"
    ).result.cost
  ).toBe("0.000000000001")
})

test("flags invalid and incomplete trades without returning partial totals", () => {
  for (const shares of [
    "1e4",
    "-2",
    "abc",
    "0",
    "0.0000001",
    "1000000000000",
    "1".repeat(21),
    "1,234",
  ]) {
    expect(
      calculate([{ ...row, shares }], sale, "en").invalid.has("shares0")
    ).toBe(true)
  }
  const bad = calculate(
    [row, { shares: "", price: "0", fee: "-1" }],
    { sell: "-1", sellFee: "-1" },
    "en"
  )
  expect(bad.invalid).toEqual(new Set(["price1", "fee1", "sell", "sellFee"]))
  expect(bad.missing).toEqual(new Set(["shares1"]))
  expect(bad.result).toEqual({})
})

test("adds, edits and removes purchases and separates a blank sale from zero", () => {
  render(<StockProfitCalculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  expect(screen.getByText("95.00")).toBeTruthy()
  click(m.add)
  fill("Purchase 3 · Shares", "5")
  expect(screen.getByText(m.missing)).toBeTruthy()
  fill("Purchase 3 · Price per share", "10")
  expect(screen.getByText("285.00")).toBeTruthy()
  fill(m.sell, "")
  expect(screen.getByText(m.needPrice)).toBeTruthy()
  fill(m.sell, "0")
  expect(screen.getByText("-1,155.00")).toBeTruthy()
  fill(m.sellFee, "-4")
  expect(screen.getByRole("alert").textContent).toBe(m.invalid)
  click("Remove purchase 2")
  click("Remove purchase 2")
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fill("Purchase 1 · Shares", "   ")
  click(m.example)
  expect(screen.getByText("8.62%")).toBeTruthy()
})

test("the displayed break-even quote can be used as the sale price", () => {
  for (const lang of ["en", "de"]) {
    const purchases = [{ ...row, price: "1234" }]
    const sell = calculate(purchases, sale, lang).result.even!
    expect(calculate(purchases, { ...sale, sell }, lang).result.profit).toBe(
      lang === "en" ? "0.000002" : "0,000002"
    )
  }
})
