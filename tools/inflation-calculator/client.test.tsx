import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { calculate } from "./core/inflation"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const input = {
  amount: "1000",
  rate: "3",
  years: "2",
  start: "100",
  end: "125",
}

test("compounds price changes and discounts fixed cash in the opposite direction", () => {
  expect(calculate(input, "annual", "en").result).toEqual({
    cost: "1,060.90",
    power: "942.60",
    change: "6.09%",
  })
  expect(calculate(input, "index", "en").result).toEqual({
    cost: "1,250.00",
    power: "800.00",
    change: "25%",
  })
})

test("handles unchanged prices and deflation", () => {
  expect(calculate({ ...input, rate: "0" }, "annual", "en").result).toEqual({
    cost: "1,000.00",
    power: "1,000.00",
    change: "0%",
  })
  const falling = { cost: "800.00", power: "1,250.00", change: "-20%" }
  expect(
    calculate({ ...input, rate: "−20", years: "1" }, "annual", "en").result
  ).toEqual(falling)
  expect(
    calculate({ ...input, start: "125", end: "100" }, "index", "en").result
  ).toEqual(falling)
})

test("reads local decimals and rounds once to cents", () => {
  expect(
    calculate(
      { ...input, amount: "1", rate: "0,5", years: "1" },
      "annual",
      "de"
    ).result?.cost
  ).toBe("1,01")
  expect(
    calculate({ ...input, start: "١٠٠", end: "١٢٥" }, "index", "ar").result
      ?.cost
  ).toBe((1250).toLocaleString("ar", { minimumFractionDigits: 2 }))
})

test("keeps very large factors and tiny positive amounts finite and visible", () => {
  const result = calculate(
    { ...input, rate: "1000000", years: "100" },
    "annual",
    "en"
  ).result
  expect(result?.cost).toContain("e+")
  expect(result?.power).toContain("e-")
  expect(result?.change).toContain("e+")
})

test("rejects undefined price ratios, fractional years and invalid amounts", () => {
  expect(
    calculate(
      { ...input, rate: "-100", years: "1.5", amount: "0" },
      "annual",
      "en"
    ).errors
  ).toEqual({ rate: "rateError", years: "yearsError", amount: "positive" })
  expect(
    calculate({ ...input, start: "0", end: "-10" }, "index", "en").errors
  ).toEqual({ start: "positive", end: "positive" })
  for (const amount of ["", "1e4", "1,234", "x", "1".repeat(21)])
    expect(calculate({ ...input, amount }, "annual", "en").result).toBeNull()
})

test("switches methods without losing edits, copies results and restores examples", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.rate), { target: { value: "-100" } })
  expect(screen.getByRole("alert").textContent).toBe(m.rateError)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.index))
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("800.00"))
  fireEvent.change(screen.getByLabelText(m.end), { target: { value: "150" } })
  fireEvent.click(screen.getByText(m.annual))
  expect(screen.getByRole("alert").textContent).toBe(m.rateError)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.amount))
  expect(screen.getByRole("status").textContent).toBe(m.empty)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("942.60")).toBeTruthy()
  fireEvent.click(screen.getByText(m.index))
  expect(screen.getByText("1,500.00")).toBeTruthy()
})

test("rounds half cents correctly when the CPI ratio repeats", () => {
  const compare = (start: string, end: string) =>
    calculate({ ...input, amount: "39", start, end }, "index", "en").result
  expect(compare("104", "109")?.cost).toBe("40.88")
  expect(
    calculate(
      { ...input, amount: "9", start: "101", end: "120" },
      "index",
      "en"
    ).result?.power
  ).toBe("7.58")
})

test.each([
  ["ja", "２．５"],
  ["th", "๒.๕"],
])("reads local rate digits in %s", (lang, rate) => {
  expect(calculate({ ...input, rate }, "annual", lang).result?.cost).toBe(
    "1,050.63"
  )
})

test("marks a price drop rounded to 100% as approximate", () => {
  const result = calculate(
    { ...input, rate: "-99", years: "4" },
    "annual",
    "en"
  ).result
  expect(result?.change).toBe("≈ -100%")
  expect(result?.power).toBe("100,000,000,000.00")
})
