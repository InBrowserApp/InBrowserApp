import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate, type Entries } from "./core/lease"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})
const base: Entries = {
  price: "36000",
  residual: "21600",
  months: "36",
  rateType: "factor",
  rate: "0.0025",
  down: "1000",
  fees: "1000",
  tax: "8",
}
function run(patch: Partial<Entries> = {}, lang = "en") {
  return calculate({ ...base, ...patch }, lang)
}
test("adds cash down once and treats a 6 percent rate as a factor of 0.0025", () => {
  expect(run().result).toEqual({
    monthly: "587.52",
    adjusted: "36,000.00",
    depreciation: "400.00",
    rent: "144.00",
    monthlyTax: "43.52",
    total: "22,150.72",
    effective: "615.30",
  })
  expect(run({ rateType: "rate", rate: "6" })).toEqual(run())
  expect(run({ rate: "0,0025" }, "de").result?.monthly).toBe("587,52")
  expect(run({ rate: "٠٫٠٠٢٥" }, "ar").result?.monthly).toBe(
    (587.52).toLocaleString("ar")
  )
})
test("rounds each payment once and supports zero depreciation and interest", () => {
  expect(
    run({ price: "30050", residual: "18000", rateType: "rate", rate: "6" })
      .result?.monthly
  ).toBe("491.24")
  expect(
    run({
      price: "100.01",
      residual: "0",
      months: "2",
      rate: "0",
      tax: "",
      down: "",
      fees: "",
    }).result
  ).toMatchObject({ monthly: "50.01", total: "100.02" })
  expect(run({ residual: "36000", rate: "0" }).result).toMatchObject({
    monthly: "0.00",
    total: "1,000.00",
  })
  expect(run({ residual: "36000" }).result?.monthly).toBe("194.40")
})
test("rejects invalid quotes and incomplete terms", () => {
  for (const price of [
    "-1",
    "0",
    "1e2",
    "1,000",
    "1000000000001",
    "5.001",
    "1".repeat(33),
  ])
    expect(run({ price }).errors.price).toBeTruthy()
  for (const months of ["0", "1.2", "241"])
    expect(run({ months }).errors.months).toBe("termError")
  expect(run({ down: "17000" }).errors.residual).toBe("tooHigh")
  expect(run({ rate: "1.2", tax: "101" }).errors).toEqual({
    rate: "factorError",
    tax: "rateError",
  })
  expect(run({ rateType: "rate", rate: "1.11111" }).errors.rate).toBe(
    "rateError"
  )
  for (const k of ["months", "price", "rate", "residual"])
    expect(run({ [k]: "" }).result).toBeNull()
})
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("clears stale rates, copies the quote and restores defaults", async () => {
  render(<Client lang="en" messages={m} />)
  change(m.rateType, "rate")
  expect(screen.queryByText("587.52")).toBeNull()
  change(m.rate, "6")
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(copy).toHaveBeenCalledWith(
      expect.stringContaining("Annual rate (%) — 6")
    )
  )
  change(m.down, "16000")
  expect(screen.getByRole("alert").textContent).toBe(m.tooHigh)
  expect(screen.queryByText("587.52")).toBeNull()
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("587.52")).toBeTruthy()
})
test("isolates RTL amounts and treats blank fees as zero", async () => {
  render(<Client lang="he" messages={m} />)
  change(m.fees, "")
  change(m.price, "3\u202e6000")
  expect(screen.getByLabelText<HTMLInputElement>(m.price).value).toBe("36000")
  const copy = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(copy).toHaveBeenCalledWith(expect.stringContaining("\u20660\u2069"))
  )
})
