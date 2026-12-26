import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import InventoryTurnoverCalculator from "./client"
import { calculate, example, initial } from "./turnover"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("uses the period rather than annualizing and keeps unrounded balances and ratios", () => {
  expect(calculate(example, false, "en").result).toEqual({
    cost: "60,000",
    days: "90",
    average: "10,000",
    turnover: "6×",
    dio: "15",
  })
  expect(calculate(example, true, "en")).toEqual(
    calculate(example, false, "en")
  )
  expect(
    calculate({ ...example, cost: "20", start: "2", end: "4" }, false, "en")
      .result
  ).toMatchObject({ turnover: "6.67×", dio: "13.5" })
  expect(
    calculate({ ...example, cost: "1", start: "0", end: "0.01" }, false, "en")
      .result
  ).toMatchObject({ average: "0.005", turnover: "200×", dio: "0.45" })
})

test("reads localized currency amounts and avoids rounding tiny rates to zero", () => {
  expect(
    calculate({ ...example, average: "1.000,50", cost: "2.001,00" }, true, "de")
      .result
  ).toMatchObject({ average: "1.000,5", turnover: "2×", dio: "45" })
  expect(
    calculate({ ...example, cost: "０．０１" }, true, "en").result
  ).toMatchObject({ turnover: "0.000001×", dio: "90,000,000" })
  expect(calculate({ ...example, cost: "٦٠٠٠٠" }, true, "ar").result).toEqual(
    calculate(example, true, "ar").result
  )
})

test("accepts space-grouped examples without ignoring malformed groups", () => {
  for (const lang of ["fr", "no", "pl", "ru", "sv"]) {
    expect(
      calculate(
        { ...example, cost: "60 000", start: "8 000", end: "12 000" },
        false,
        lang
      ).result?.turnover
    ).toBe("6×")
    expect(
      calculate({ ...example, cost: "60 00" }, false, lang).errors.cost
    ).toBe("invalid")
  }
})

test("distinguishes missing input, invalid amounts, zero average and no sales", () => {
  expect(calculate(initial, false, "en")).toEqual({ errors: {} })
  for (const cost of ["-1", "1e3", "2x", "1234567890123456"])
    expect(calculate({ ...example, cost }, false, "en")).toEqual({
      errors: { cost: "invalid" },
    })
  for (const days of ["-1", "0", "3.5"])
    expect(calculate({ ...example, days }, false, "en")).toEqual({
      errors: { days: "invalidDays" },
    })
  expect(calculate({ ...example, start: "0", end: "0" }, false, "en")).toEqual({
    errors: { end: "zero" },
  })
  expect(calculate({ ...example, average: "0" }, true, "en")).toEqual({
    errors: { average: "zero" },
  })
  expect(calculate({ ...example, cost: "0" }, true, "en").result).toMatchObject(
    { turnover: "0×", dio: null }
  )
})

test("switches between independent balance and average inputs, copies results and clears", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<InventoryTurnoverCalculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const toggle = () =>
    fireEvent.click(screen.getByRole("checkbox", { name: m.known }))
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("textbox", { name }), {
      target: { value },
    })
  click(m.example)
  change(m.days, "")
  screen.getByText(m.invalidDays)
  change(m.days, "90")
  screen.getByText("6×")
  toggle()
  change(m.average, "5000")
  screen.getByText("12×")
  click(m.copy)
  await screen.findByText(m.copied)
  expect(write).toHaveBeenCalledWith(expect.stringContaining("7.5"))
  change(m.average, "-2")
  screen.getByText(m.invalid)
  expect(screen.queryByText("12×")).toBeNull()
  toggle()
  screen.getByText("6×")
  change(m.cost, "0")
  screen.getByText(m.noCost)
  click(m.clear)
  screen.getByText(m.empty)
  expect(
    screen.getByRole<HTMLInputElement>("textbox", { name: m.days }).value
  ).toBe("365")
})
