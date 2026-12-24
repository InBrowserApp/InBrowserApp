import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { blank, calculate, example } from "./core/commission"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
})
const run = (patch: Partial<typeof example> = {}, lang = "en") =>
  calculate({ ...example, ...patch }, lang)
test("distinguishes flat, marginal and retroactive plans", () => {
  expect(run({ tiers: [] }).result?.commission).toBe("750.00")
  expect(run().result).toMatchObject({
    commission: "900.00",
    gross: "2,900.00",
    effective: "6%",
    rows: [
      { sales: "10,000.00", commission: "500.00" },
      { sales: "5,000.00", commission: "400.00" },
    ],
  })
  expect(run({ retro: true }).result).toMatchObject({
    commission: "1,200.00",
    effective: "8%",
  })
  expect(run({ sales: "10000", retro: true }).result?.commission).toBe("800.00")
  expect(run({ sales: "10000" }).result?.commission).toBe("500.00")
  expect(run({ sales: "10000" }).result?.rows).toEqual([
    { sales: "10,000.00", rate: "5%", commission: "500.00" },
  ])
  expect(run({ sales: "10000", retro: true }).result?.rows).toEqual([
    { sales: "10,000.00", rate: "8%", commission: "800.00" },
  ])
  expect(run({ sales: "9999", retro: true }).result?.commission).toBe("499.95")
})
test("preserves precision at effective percentage rounding boundaries", () => {
  const plan = { sales: "1000000000", rate: "20" }
  const effective = (from: string) =>
    run({ ...plan, tiers: [{ id: 1, from, rate: "20.0001" }] }).result
      ?.effective
  expect(effective("500000000")).toBe("20.0001%")
  expect(effective("500000000.01")).toBe("20%")
})
test("only rounds the combined amount, including exact half cents", () => {
  expect(run({ sales: "0.10", tiers: [] }).result?.commission).toBe("0.01")
  expect(
    run({ sales: "0.20", tiers: [{ id: 1, rate: "5", from: "0.10" }] }).result
      ?.commission
  ).toBe("0.01")
  expect(run({ sales: "0", base: "" }).result).toMatchObject({
    gross: "0.00",
    effective: "—",
  })
  expect(run({ rate: "0", tiers: [], base: "" }).result?.gross).toBe("0.00")
})
test("validates rates, missing values and ascending thresholds", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  expect(run({ base: "1.234", rate: "-1" }).errors).toEqual({
    base: "amountError",
    rate: "rateError",
  })
  expect(run({ sales: "1e5", rate: "100.01" }).errors).toEqual({
    sales: "amountError",
    rate: "rateError",
  })
  expect(run({ rate: "0.12345" }).result).toBeUndefined()
  expect(
    run({ tiers: [...example.tiers, { id: 2, from: "10000", rate: "15" }] })
      .errors.from2
  ).toBe("order")
  expect(run({ tiers: [{ id: 1, from: "0", rate: "0" }] }).errors.from1).toBe(
    "order"
  )
  expect(run({ rate: "" }).result).toBeUndefined()
})
test("parses locale-specific currency amounts and fractional rates", () => {
  expect(
    run({ sales: "1.000,00", rate: "2,125", tiers: [] }, "de").result
      ?.commission
  ).toBe("21,25")
  expect(run({ sales: "15 000,00" }, "fr").result?.commission).toBe("900,00")
})
test("adds and removes tiers, changes method and copies the breakdown", () => {
  vi.useFakeTimers()
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.add)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(screen.getByLabelText(m.from + " 3"))
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.from + " 3", "1")
  expect(screen.getByRole("alert").textContent).toBe(m.order)
  change(m.from + " 3", "12000")
  change(m.rate + " 3", "10")
  expect(screen.getByText("960.00")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.retro))
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining(
      m.method +
        " · " +
        m.retro +
        "\n" +
        m.breakdown +
        "\n15,000.00 × 10% = 1,500.00"
    )
  )
  click(m.remove + " 3")
  click(m.remove + " 2")
  expect(screen.queryByText(m.method)).toBeNull()
  change(m.sales, "200")
  expect(screen.getByText("2,010.00")).toBeTruthy()
  click(m.clear)
  vi.advanceTimersToNextFrame()
  expect(document.activeElement).toBe(screen.getByLabelText(m.sales))
  click(m.example)
  expect(screen.getByText("900.00")).toBeTruthy()
})
test("copies isolated RTL values", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2068900.00\u2069")
  )
})
