import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, example, type Values } from "./core/ccc"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function financial(changes: Partial<Values> = {}, lang = "en") {
  return calculate({ ...example, ...changes }, "financial", lang)
}
test("compares cash and operating cycles and flags estimated payment days", () => {
  expect(financial().result).toEqual({
    cycle: "30",
    operating: "45",
    dio: "30",
    dso: "15",
    dpo: "15",
    estimated: true,
    direction: "positive",
  })
  expect(calculate(example, "direct", "en").result).toEqual({
    ...financial().result,
    estimated: false,
  })
  expect(financial({ purchases: "15000" }).result).toMatchObject({
    cycle: "-15",
    dpo: "60",
    estimated: false,
    direction: "negative",
  })
})
test("combines exact ratios before rounding and detects exact zero", () => {
  const base = {
    period: "1",
    cost: "3",
    inventory: "1",
    sales: "6",
    receivables: "1",
    payables: "1",
    purchases: "2",
  }
  expect(financial(base).result).toMatchObject({
    cycle: "0",
    direction: "zero",
  })
  expect(
    financial({ ...base, sales: "3", payables: "0" }).result
  ).toMatchObject({ operating: "0.67", dio: "0.33", dso: "0.33" })
  expect(financial({ ...base, payables: "1.000002" }).result).toMatchObject({
    cycle: "-0.000001",
    direction: "negative",
  })
})
test("parses localized balances and accepts zero receivables", () => {
  expect(
    financial(
      {
        inventory: "２０．０００，５０",
        receivables: "-0",
        payables: "10.500,00",
      },
      "de"
    ).result
  ).toMatchObject({ cycle: "14,25", dso: "0" })
  expect(financial({ period: "९०" }, "hi").result?.cycle).toBe("30")
})
test("validates period, balances and denominators in the active mode", () => {
  expect(
    financial({
      period: "1.5",
      sales: "0",
      cost: "-1",
      purchases: "0",
      inventory: "-1",
    }).errors
  ).toEqual({
    period: "periodError",
    sales: "positiveError",
    cost: "positiveError",
    purchases: "positiveError",
    inventory: "error",
  })
  for (const period of [
    "0",
    "1e2",
    "2".repeat(16),
    "９".repeat(10000),
    "bad",
    "",
  ])
    expect(financial({ period }).result).toBeUndefined()
  expect(
    calculate({ ...example, cost: "bad", dpo: "0.005" }, "direct", "en").result
      ?.cycle
  ).toBe("45")
})
test("retains separate drafts, clears the active mode and restores its example", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.dpo), { target: { value: "60" } })
  screen.getByText("-15")
  screen.getByText(m.negative)
  fireEvent.click(screen.getByText(m.financial))
  screen.getByText(m.estimate)
  expect(
    screen.getByLabelText(m.purchases).getAttribute("aria-describedby")
  ).toBe(screen.getByText(m.hint).id)
  fireEvent.change(screen.getByLabelText(m.sales), { target: { value: "0" } })
  screen.getByText(m.positiveError)
  expect(screen.queryByText(m.prompt)).toBeNull()
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: m.copy }).disabled
  ).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.period))
  screen.getByText(m.prompt)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText(m.estimate)
  fireEvent.click(screen.getByText(m.direct))
  screen.getByText("-15")
})
test("copies the direction and the estimate only when applicable", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.financial))
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining(m.estimate))
  fireEvent.change(screen.getByLabelText(m.purchases), {
    target: { value: "20000" },
  })
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[1]![0]).toContain(m.zero)
  expect(writeText.mock.calls[1]![0]).not.toContain(m.estimate)
})
test("isolates copied day counts in RTL", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206630\u2069")
  )
})
test("keeps fractional day inputs distinct from grouped amounts", () => {
  const values = { ...example, dio: "0,125", dso: "0", dpo: "1" }
  expect(calculate(values, "direct", "en").errors.dio).toBe("error")
  expect(calculate(values, "direct", "de").result?.cycle).toBe("-0,88")
  expect(
    calculate({ ...values, dio: "0.125" }, "direct", "de").errors.dio
  ).toBe("error")
  expect(financial({ sales: "90,000" }).result?.cycle).toBe("30")
  expect(financial({ sales: "0,125" }).errors.sales).toBe("positiveError")
})
test("counts entered digits without adding an implicit leading zero", () => {
  expect(financial({ inventory: ".123456789012345" }).errors).toEqual({})
  expect(financial({ inventory: ".1234567890123456" }).errors.inventory).toBe(
    "error"
  )
})
