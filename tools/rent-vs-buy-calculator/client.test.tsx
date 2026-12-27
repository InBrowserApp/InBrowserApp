import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import Calculator from "./client"
import { calculate, example } from "./comparison"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const fiveYears = {
  rent: "1000",
  stay: "5",
  price: "120000",
  down: "24000",
  rate: "0",
  term: "10",
  other: "300",
  buyFee: "3",
  sellFee: "6",
  rentGrowth: "",
  otherGrowth: "",
  growth: "",
  return: "",
}

test("reconciles both balances and the first annual lead in the worked example", () => {
  const result = calculate(fiveYears, "en").result!
  expect(result.first).toBe(2)
  expect(result.payment.toNumber()).toBe(800)
  expect(result.renterStart.toNumber()).toBe(27600)
  expect(result.final.balance.toNumber()).toBe(48000)
  expect(result.final.buying.toNumber()).toBe(64800)
  expect(result.final.renting.toNumber()).toBe(33600)
  expect(result.final.difference.toNumber()).toBe(31200)
})

test("a cash buyer can lead initially but fall behind when expenses rise", () => {
  const inputs = {
    ...fiveYears,
    down: "120000",
    sellFee: "",
    buyFee: "",
    rate: "unused",
    term: "",
    other: "900",
    otherGrowth: "50",
    stay: "2",
  }
  const { cash, errors, result } = calculate(inputs, "en")
  expect(errors).toEqual({})
  expect(cash).toBe(true)
  expect(result?.first).toBe(1)
  expect(result?.final.ownerSavings.toNumber()).toBe(1200)
  expect(result?.final.difference.toNumber()).toBe(-3000)
  const tie = calculate(
    { ...inputs, other: "1000", otherGrowth: "0" },
    "en"
  ).result!
  expect(tie.first).toBeUndefined()
  expect(tie.final.difference.isZero()).toBe(true)
})

test("invests the cash flow saved after payoff and changes rent annually", () => {
  const { result } = calculate(
    {
      ...fiveYears,
      stay: "2",
      term: "1",
      rentGrowth: "10",
      price: "12000",
      down: "0",
      buyFee: "",
      sellFee: "",
    },
    "en"
  )
  expect(result?.years[0]?.balance.toNumber()).toBe(0)
  expect(result?.final.ownerSavings.toNumber()).toBe(9600)
  expect(result?.final.renting.toNumber()).toBe(3600)
})
test("applies the effective annual return to the initial funds and deposits at month-end", () => {
  const { result } = calculate(
    {
      ...fiveYears,
      price: "10000",
      down: "10000",
      stay: "1",
      buyFee: "",
      sellFee: "",
      return: "12",
    },
    "en"
  )
  expect(result?.final.renting.toNumber()).toBe(11200)
  const monthly = 1.12 ** (1 / 12) - 1
  expect(result?.final.ownerSavings.toNumber()).toBeCloseTo(
    (700 * 0.12) / monthly,
    2
  )
})
test("rounds an exact half-cent after six full years of declining investments", () => {
  const r = calculate(
    {
      ...fiveYears,
      price: "865000",
      down: "865000",
      buyFee: "",
      return: "-10",
      stay: "6",
    },
    "en"
  ).result!
  expect(r.final.renting.toNumber()).toBe(459696.47)
})
test("allows negative equity and localized price changes with a fixed rate loan", () => {
  const { result } = calculate({ ...example, stay: "1", growth: "−30,5" }, "de")
  expect(result?.payment.toNumber()).toBe(1438.92)
  expect(result?.final.sale.toNumber()).toBe(208500)
  expect(result?.final.net.isNegative()).toBe(true)
  expect(result?.first).toBeUndefined()
})
test("preserves full-width input without turning footnotes into digits", () => {
  const pasted = calculate({ ...example, rate: "6¹", rent: "1800²" }, "en")
  expect(pasted.errors).toEqual({ rate: "invalid", rent: "invalid" })
  expect(pasted.result).toBeUndefined()
  const fullWidth = calculate(
    { ...example, rate: "６．０", growth: "－３" },
    "ja"
  )
  expect(fullWidth.result?.payment.toNumber()).toBe(1438.92)
  expect(fullWidth.result?.years[0]?.sale.toNumber()).toBe(291000)
})
test("rejects invalid fields and withholds incomplete projections", () => {
  const { errors, result } = calculate(
    {
      ...example,
      stay: "1.5",
      down: "300001",
      term: "51",
      rate: "-0.1",
      return: "-100",
      other: "0.001",
      growth: "1e5",
      sellFee: "101",
    },
    "en"
  )
  expect(result).toBeUndefined()
  expect(errors).toEqual({
    stay: "yearsError",
    down: "downError",
    term: "yearsError",
    rate: "rateError",
    return: "growthError",
    other: "amountError",
    growth: "invalid",
    sellFee: "rateError",
  })
  for (const key of ["price", "stay", "rent", "rate", "term"])
    expect(calculate({ ...example, [key]: "" }, "en").result).toBeUndefined()
})
test("updates comparisons, copies the annual table, clears stale results and restores loan fields", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator messages={m} lang="en" />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const down = screen.getByLabelText(m.down)
  fireEvent.change(down, { target: { value: "300000" } })
  expect(screen.queryByLabelText(m.rate)).toBeNull()
  fireEvent.change(down, { target: { value: "60000" } })
  expect((screen.getByLabelText(m.rate) as HTMLInputElement).value).toBe("6")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("10\t117,657.43\t192,212.66")
  )
  fireEvent.change(down, { target: { value: "300001" } })
  expect(screen.getByText(m.downError)).toBeDefined()
  expect(screen.queryByText(m.copy)).toBeNull()
  click(m.clear)
  expect(screen.getByText(m.missing)).toBeDefined()
  click(m.example)
  expect(screen.getByText("74,555.23")).toBeDefined()
})
