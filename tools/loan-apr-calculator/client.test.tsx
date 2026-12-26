import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, formatResults } from "./core/apr"
import m from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)
const sample = { amount: "10000", rate: "6", months: "36", fee: "200" }
const calc = (changes: Partial<typeof sample>, lang = "en") =>
  calculate({ ...sample, ...changes }, lang)
test("matches a fixed-rate quote without rounding the monthly cash flow", () => {
  expect(formatResults(calc({}).result!, "en")).toEqual({
    apr: "7.3618%",
    effective: "7.6154%",
    payment: "304.22",
    net: "9,800.00",
    interest: "951.90",
    cost: "1,151.90",
  })
  expect(calc({ fee: "" }).result?.apr.toNumber()).toBe(0.06)
  expect(
    calc({ months: "1", rate: "0", fee: "400" }).result?.apr.toNumber()
  ).toBeCloseTo(0.5, 12)
  expect(calc({ rate: "0", fee: "0" }).result?.interest.toNumber()).toBe(0)
})
test("formats extreme rates and reads localized decimals", () => {
  const tiny = calc({
    amount: "1000000000000",
    rate: "0",
    fee: "0.01",
    months: "600",
  }).result!
  expect(formatResults(tiny, "en").apr).not.toBe("0%")
  const high = calc({ amount: "1000000000000", fee: "999999999999.99" }).result!
  expect(formatResults(high, "en").effective).toContain("E")
  for (const [lang, rate] of [
    ["de", "6,5"],
    ["ar", "٦.٥"],
    ["th", "๖.๕"],
    ["ja", "６．５"],
  ] as const)
    expect(calc({ rate, fee: "0" }, lang).result?.apr.toNumber()).toBe(0.065)
})
test("rejects invalid terms, rates, money and nonpositive proceeds", () => {
  for (const amount of ["0", "-1", "1e5", "1000000000001", "10.000", "bad"])
    expect(calc({ amount }).errors.amount).toBe("amountError")
  for (const rate of ["-1", "abc", "100.01", "0.00001"])
    expect(calc({ rate }).errors.rate).toBe("rateError")
  for (const months of ["0", "1.5", "601", "bad"])
    expect(calc({ months }).errors.months).toBe("termError")
  for (const fee of ["-1", "bad", "0.001"])
    expect(calc({ fee }).errors.fee).toBe("feeError")
  expect(calc({ fee: "10000" }).errors.fee).toBe("netError")
  expect(calc({ months: "" }).result).toBeUndefined()
  expect(calc({ rate: "" }).result).toBeUndefined()
})
test("recalculates without fees and hides outdated results on invalid input", () => {
  render(<Client lang="en" messages={m} />)
  const fee = screen.getByLabelText(m.fee)
  fireEvent.change(fee, { target: { value: "" } })
  expect(screen.getByText("6%")).toBeTruthy()
  fireEvent.change(fee, { target: { value: "11000" } })
  expect(screen.getByText(m.netError)).toBeTruthy()
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.missing)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("7.3618%")).toBeTruthy()
})
test("rounds half cents up and normalizes negative zero", () => {
  const one = calc({ amount: "1005", rate: "2", months: "1", fee: "" }).result!
  expect(one.payment.toFixed()).toBe("1006.675")
  expect(formatResults(one, "en").interest).toBe("1.68")
  const two = calc({ amount: "401", months: "2", fee: "0" }).result!
  expect(two.payment.toFixed()).toBe("202.005")
  expect(formatResults(two, "en").payment).toBe("202.01")
  expect(formatResults(two, "en").interest).toBe("3.01")
  expect(
    formatResults(calc({ rate: "-0", fee: "-0" }).result!, "en")
  ).toMatchObject({ apr: "0%", cost: "0.00" })
})
