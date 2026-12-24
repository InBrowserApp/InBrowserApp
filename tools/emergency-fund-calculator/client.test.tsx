import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, example, blank } from "./core/fund"
import Tool from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (input: Partial<typeof example>, lang = "en") =>
  calculate({ ...example, ...input }, lang)
test("compares expenses and rounds the last deposit up to a whole month", () => {
  const { result } = run({})
  expect(result).toMatchObject({
    target: "12,000.00",
    coverage: "2.25",
    time: "19",
    balance: "7,500.00",
  })
  expect(result?.rows.map((r) => r.gap)).toEqual([
    "1,500.00",
    "7,500.00",
    "19,500.00",
  ])
})
test("does not round a one-cent shortfall to full coverage", () => {
  expect(run({ saved: "11999.99", deposit: "0.01" }).result).toMatchObject({
    time: "1",
    coverage: "5.99",
    progress: 99,
    balance: "0.01",
  })
  expect(run({ saved: "12000", deposit: "0" }).result).toMatchObject({
    time: "reached",
    progress: 100,
    surplus: false,
  })
  expect(run({ saved: "12000.01" }).result).toMatchObject({
    time: "reached",
    surplus: true,
    balance: "0.01",
  })
  expect(
    run({ expenses: "0.1", months: "3", deposit: "0.01", saved: "0.27" }).result
      ?.time
  ).toBe("3")
})
test("handles optional savings, localized decimals and missing deposits", () => {
  expect(run({ deposit: "", saved: "" }).result).toMatchObject({
    time: "noDeposit",
    coverage: "0",
    balance: "12,000.00",
  })
  expect(run({ expenses: "123,45", months: "2" }, "de").result?.target).toBe(
    "246,90"
  )
  expect(run({ months: "٦", expenses: "١٢٣٫٤٥" }, "ar").result).toBeDefined()
  expect(run(blank).errors).toEqual({})
})
test("rejects ambiguous thousands separators even with trailing zeros", () => {
  for (const lang of ["en", "de"]) {
    for (const expenses of ["2,000", "2.000", "1,230", "1.230"])
      expect(run({ expenses }, lang).errors.expenses).toBe("invalid")
  }
  expect(run({ saved: "٢٫٠٠٠" }, "ar").errors.saved).toBe("invalid")
})
test("rejects invalid money and horizons", () => {
  for (const months of ["-1", "0", "61", "1.5", "x"])
    expect(run({ months }).errors.months).toBe("range")
  for (const saved of ["-1", "3.456", "1e3", "bad", "1".repeat(25)])
    expect(run({ saved }).errors.saved).toBe("invalid")
  expect(run({ expenses: "0" }).errors.expenses).toBe("positive")
})
test("handles live updates, copy and recovery from errors", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const edit = (i: number, v: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, {
      target: { value: v },
    })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Months to goal · 19")
  )
  expect(screen.getByLabelText(m.target).textContent).toBe("12,000.00")
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Essential monthly expenses · 2,000.00")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Monthly contribution · 400.00")
  )
  edit(3, "")
  expect(screen.getByText(m.noDeposit)).toBeTruthy()
  edit(2, "12345")
  expect(screen.getByText(m.surplus)).toBeTruthy()
  expect(screen.getByText(m.reached)).toBeTruthy()
  edit(1, "61")
  expect(screen.getByRole("alert").textContent).toBe(m.range)
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  click(m.clear)
  expect(document.activeElement).toBe(screen.getAllByRole("textbox")[0])
  expect(screen.getByText(m.empty)).toBeTruthy()
  click(m.example)
  expect(screen.getByText("2.25")).toBeTruthy()
})
