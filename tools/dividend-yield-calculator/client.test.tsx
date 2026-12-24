import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, type Entries } from "./core/dividend"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const base: Entries = {
  price: "50",
  dividend: "0.5",
  frequency: "quarterly",
  shares: "100",
  tax: "15",
}
function run(patch: Partial<Entries> = {}, lang = "en") {
  return calculate({ ...base, ...patch }, lang)
}

test("annualizes regular dividends and applies withholding once", () => {
  expect(run().result).toEqual({
    yield: "4.00%",
    perShare: "2.00",
    netYield: "3.40%",
    gross: "200.00",
    withheld: "30.00",
    net: "170.00",
    payment: "42.50",
  })
  expect(run({ dividend: "2", frequency: "annual" }).result?.payment).toBe(
    "170.00"
  )
  expect(
    run({ dividend: "0,5", shares: "2,5", frequency: "semiannual" }, "de")
      .result?.payment
  ).toBe("1,06")
  expect(run({ price: "٥٠", dividend: "٠٫٥" }, "ar").result).toEqual(
    run({ dividend: "0٫5" }, "ar").result
  )
})
test("keeps precision until presentation and supports zero dividends", () => {
  expect(
    run({ shares: "1", dividend: "0.005", frequency: "monthly", tax: "" })
      .result
  ).toMatchObject({ gross: "0.06", payment: "0.01", withheld: "0.00" })
  expect(run({ tax: "100" }).result?.net).toBe("0.00")
  expect(run({ dividend: "0" }).result?.yield).toBe("0.00%")
  expect(run({ shares: "0" }).result?.payment).toBe("0.00")
  expect(
    run({ price: "999999999999", dividend: "0.000001", frequency: "annual" })
      .result?.yield
  ).not.toBe("0.00%")
  expect(
    run({
      shares: "999999999999",
      dividend: "999999999999",
      frequency: "monthly",
    }).result?.gross
  ).toBe("11,999,999,999,976,000,000,000,012.00")
})
test("rejects invalid amounts and withholding without stale figures", () => {
  for (const price of [
    "0",
    "-1",
    "1e2",
    "1,000",
    "1000000000000",
    "1".repeat(25),
    "0.0000001",
  ])
    expect(run({ price }).errors.price).toBe("priceError")
  for (const tax of ["-1", "100.0001", "5.22222", "1.234500"])
    expect(run({ tax }).errors.tax).toBe("taxError")
  expect(run({ shares: "oops", dividend: "-1" }).errors).toEqual({
    shares: "amountError",
    dividend: "amountError",
  })
  expect(run({ shares: "oops" }).result).toBeNull()
  expect(run({ price: "" }).result).toBeNull()
  expect(run({ dividend: "" }).result).toBeNull()
})
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("allows yield alone and copies the selected frequency", async () => {
  render(<Client lang="en" messages={m} />)
  change(m.shares, "")
  expect(screen.getByText(m.addShares)).toBeTruthy()
  expect(screen.queryByText(m.net)).toBeNull()
  change(m.frequency, "monthly")
  expect(screen.getByText("12.00%")).toBeTruthy()
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("Payment frequency — Monthly")
    )
  )
  change(m.price, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.priceError)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("42.50")).toBeTruthy()
})
test("formats RTL summaries with isolated amounts", async () => {
  render(<Client lang="he" messages={m} />)
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(copy).toHaveBeenCalledWith(expect.stringContaining("\u206650\u2069"))
  )
})
test.each([
  [m.shares, "oops", m.amountError],
  [m.tax, "101", m.taxError],
])(
  "does not request valid price and dividend when %s is invalid",
  (label, value, error) => {
    render(<Client lang="en" messages={m} />)
    change(label!, value!)
    expect(screen.getByRole("alert").textContent).toBe(error)
    expect(screen.queryByText(m.empty)).toBeNull()
    expect(
      screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
    ).toBe(true)
  }
)
