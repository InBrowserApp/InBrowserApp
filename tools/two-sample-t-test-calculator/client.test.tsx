import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, welch } from "./core/welch"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("matches SciPy Welch inference without rounding degrees of freedom", () => {
  const a = { n: 30, mean: "85", sd: 10 },
    b = { n: 25, mean: "79", sd: 12 }
  const r = welch(a, b)
  expect(r.df).toBeCloseTo(46.834752295107, 10)
  expect(r.t).toBeCloseTo(1.98970959728, 10)
  expect(r.p).toBeCloseTo(0.052479758187, 10)
  expect(r.margin).toBeCloseTo(6.0669996343287, 9)
  expect(welch(b, a)).toEqual({ ...r, difference: -6, t: -r.t })
  expect(welch(a, a).p).toBe(1)
})
test("preserves close decimal means, bounds tiny probabilities and flags unreliable endpoints", () => {
  const run = (mean: string, sd: string) =>
    calculate(
      {
        a: { ...example.a, mean, sd },
        b: { ...example.b, mean: "123456789.12345", sd },
      },
      "en"
    )
  expect(run("123456789.12346", "1").result?.difference).toBe("0.00001")
  expect(run("0", "1").result?.p).toBe("< 1E-6")
  expect(run("0", "0.0000001").precision).toBe(true)
})
test("checks each summary in the active locale", () => {
  const check = (n: string, mean: string, sd: string) =>
    calculate({ ...example, a: { n, mean, sd } }, "de")
  expect(check("๓๐", "−２,５", "1,5").result?.difference).toBe("-81,5")
  expect(check("1", "1e99", "0").errors.a).toEqual({
    n: "sizeError",
    mean: "meanError",
    sd: "sdError",
  })
  expect(check("2,5", "1,5¹", "1").errors.a).toEqual({
    n: "sizeError",
    mean: "meanError",
  })
  expect(check("1000000001", "1234567890123456", "-1").errors.a.mean).toBe(
    "meanError"
  )
  expect(check("1000000000", "0", "1").result).toBeDefined()
})
test("recalculates, clears and restores the summaries with accessible input names", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const field = screen.getByRole("textbox", { name: "Group B Mean" })
  fireEvent.change(field, { target: { value: "85" } })
  screen.getByText("1")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Two-sided p-value · 1")
  )
  fireEvent.change(field, { target: { value: "invalid" } })
  screen.getByText(m.meanError)
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.queryByRole("status")).toBeNull()
  fireEvent.change(field, { target: { value: "1000000000000000" } })
  screen.getByText(m.precision)
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("0.0524798")
})
test("isolates copied numbers in RTL text", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660.0524798\u2069")
  )
})

test("preserves the side of the 5% threshold and suppresses negative zero", () => {
  const run = (mean: string, b = "79") =>
    calculate({ a: { ...example.a, mean }, b: { ...example.b, mean: b } }, "en")
      .result
  expect(Number(run("85.066999")?.p)).toBeGreaterThan(0.05)
  expect(Number(run("85.067")?.p)).toBeLessThan(0.05)
  expect(run("-0", "0")).toMatchObject({ t: "0", difference: "0", p: "1" })
})
