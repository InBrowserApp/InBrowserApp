import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import Client from "./client"
import { calculate, empty } from "./core/sharpe"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

const annual = (returns: string, volatility: string, risk = "3") =>
  calculate({ ...empty, returns, volatility, risk }, "annual", "en")
const monthly = (series: string, risk = "0", lang = "en") =>
  calculate({ ...empty, series, risk }, "monthly", lang)

it("uses consistent percentage points, including negative excess returns", () => {
  expect(annual("12%", "15").result?.ratio.toString()).toBe("0.6")
  expect(annual("−3", "12").result?.ratio.toString()).toBe("-0.5")
  expect(annual("3", "1").result?.ratio.isZero()).toBe(true)
  expect(annual("?", "0", "bad").errors).toEqual({
    returns: "invalid",
    volatility: "positive",
    risk: "invalid",
  })
  expect(annual("1", "abc").errors.volatility).toBe("invalid")
  expect(annual("1e3", "-1").result).toBeUndefined()
  expect(annual("12", "5", "").result).toBeUndefined()
})

it("uses the monthly equivalent rate and sample deviation, skipping blank lines", () => {
  const r = monthly(
    "1,5%\r\n\r\n−0,5%\n3,5",
    "12,682503013196972",
    "de"
  ).result!
  expect(r.count).toBe(3)
  expect(r.mean!.toNumber()).toBe(1.5)
  expect(r.monthlyRate!.toNumber()).toBeCloseTo(1, 12)
  expect(r.deviation!.toNumber()).toBe(2)
  expect(r.ratio.toNumber()).toBeCloseTo(Math.sqrt(12) / 4, 12)
  expect(monthly("١٪\n٣٪", "٠", "ar").result?.ratio.toNumber()).toBeCloseTo(
    Math.sqrt(24),
    12
  )
})

it("accepts full-width input and a leading Turkish percent sign without allowing grouped values", () => {
  expect(annual("１２％", "１５", "３").result?.ratio.toString()).toBe("0.6")
  expect(
    monthly("%1,5\n%−0,5", "%0", "tr").result?.ratio.toNumber()
  ).toBeCloseTo(Math.sqrt(1.5), 12)
  const percent = new Intl.NumberFormat("tr", { style: "percent" })
  const series = [-0.01, 0.01, 0.03].map(percent.format).join("\n")
  expect(monthly(series, "%0", "tr").result?.mean?.toString()).toBe("1")
  expect(monthly("-%1%\n%2", "%0", "tr").line).toBe(1)
  expect(monthly("1,000\n2").errors.series).toBe("line")
  expect(annual("1".repeat(21), "3").errors.returns).toBe("invalid")
})

it("reports bad lines and undefined ratios without returning partial results", () => {
  expect(monthly("2\n\n1,2\n3")).toEqual({
    errors: { series: "line" },
    line: 3,
  })
  expect(monthly("1").errors.series).toBe("few")
  expect(monthly("1\n1.00%").errors.series).toBe("zero")
  expect(monthly("1\n2", "-100").errors.risk).toBe("riskError")
  expect(monthly("1\n2", "").result).toBeUndefined()
  expect(monthly("1\n2\n".repeat(600)).result?.count).toBe(1200)
  expect(monthly("1\n".repeat(1201)).errors.series).toBe("large")
})

const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
it("keeps both sets of inputs and copies the current breakdown", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.returns))
  expect(screen.getByText("0.60")).toBeTruthy()
  click(m.copy)
  expect(writeText.mock.calls[0]?.[0]).toContain("Annual excess return\t9%")
  fill(m.mode, "monthly")
  screen.getByLabelText(m.effective)
  fill(m.series, "  \n")
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("1.7321")).toBeTruthy()
  fill(m.series, "3\n?\n1")
  expect(screen.getByRole("alert").textContent).toContain("2")
  expect(screen.queryByText("1.7321")).toBeNull()
  expect(screen.queryByText(m.empty)).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.series))
  fill(m.mode, "annual")
  expect(screen.getByText("0.60")).toBeTruthy()
  fill(m.volatility, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  fill(m.volatility, "0.0000000001")
  expect(screen.getByText(/9.00E10/)).toBeTruthy()
  fill(m.volatility, "1000000")
  expect(screen.getByText(/9.00E-6/)).toBeTruthy()
})

it("rounds the ratio and percentage from decimal values for display and copy", () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fill(m.volatility, "1")
  fill(m.risk, "0")
  fill(m.returns, "10.00005")
  expect(screen.getByText("10.0001%")).toBeTruthy()
  click(m.copy)
  expect(writeText.mock.calls[0]?.[0]).toContain(
    "Annual excess return\t10.0001%"
  )
  fill(m.returns, "1.234549999999999999")
  expect(screen.getByText("1.2345")).toBeTruthy()
})
