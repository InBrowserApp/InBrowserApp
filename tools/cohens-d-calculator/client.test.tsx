import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, effectSize } from "./core/effect"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("weights the sample variances by degrees of freedom and preserves direction", () => {
  const a = { n: 3, mean: "10", sd: 1 },
    b = { n: 5, mean: "7", sd: 2 }
  const effect = effectSize(a, b)!
  expect(effect.pooled).toBeCloseTo(Math.sqrt(3), 14)
  expect(effect.d).toBeCloseTo(Math.sqrt(3), 14)
  expect(effect.g).toBeCloseTo(8 / (3 * Math.sqrt(Math.PI)), 14)
  expect(effectSize(b, a)).toEqual({
    ...effect,
    d: -effect.d,
    g: -effect.g,
    difference: -3,
  })
})
test("handles the minimum size, a constant group and the large-sample limit", () => {
  const a = { n: 2, mean: "1", sd: 0 },
    b = { n: 2, mean: "0", sd: Math.SQRT2 }
  expect(effectSize(a, b)?.g).toBeCloseTo(1 / Math.sqrt(Math.PI), 14)
  expect(effectSize(a, a)).toBeNull()
  expect(effectSize({ ...a, n: 1e9 }, { ...b, n: 1e9 })?.g).toBeCloseTo(
    0.999999999625,
    12
  )
})
test("subtracts close decimal means before converting and suppresses negative zero", () => {
  const run = (mean: string, other: string) =>
    calculate(
      { a: { ...example.a, mean }, b: { ...example.b, mean: other } },
      "en"
    ).result
  expect(run("123456789.12346", "123456789.12345")?.d).toBe("1E-6")
  expect(run("-0", "0")).toMatchObject({ d: "0", g: "0", difference: "0" })
})
test("checks each summary in the active locale", () => {
  const check = (n: string, mean: string, sd: string) =>
    calculate({ ...example, a: { n, mean, sd } }, "de")
  expect(check("３０", "−２,５", "1,5").result?.difference).toBe("-82,5")
  expect(check("1", "1e99", "-1").errors.a).toEqual({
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
  screen.getByText(m.empty)
  click(m.example)
  const field = screen.getByRole("textbox", { name: "Group B Mean" })
  fireEvent.change(field, { target: { value: "85" } })
  expect(screen.getAllByText("0")).toHaveLength(3)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Cohen’s d · 0")
  )
  fireEvent.change(field, { target: { value: "invalid" } })
  screen.getByText(m.meanError)
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.queryByRole("status")).toBeNull()
  fireEvent.change(field, { target: { value: "80" } })
  click(m.swap)
  screen.getByText("-0.5")
  for (const sd of screen.getAllByRole("textbox", {
    name: /standard deviation/,
  }))
    fireEvent.change(sd, { target: { value: "0" } })
  screen.getByText(m.zero)
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("0.5")
})
test("isolates copied numbers in RTL text", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.example }))
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20660.5\u2069")
  )
})

test.each(["hi", "fr", "ru", "th"])(
  "accepts the localized sample limit in %s",
  (lang) => {
    render(<Tool lang={lang} messages={m} />)
    const n = screen.getByRole("textbox", { name: "Group A Sample size" })
    fireEvent.change(n, { target: { value: "1" } })
    const upper = (1e9).toLocaleString(lang)
    expect(screen.getByRole("alert").textContent).toContain(upper)
    fireEvent.change(n, { target: { value: upper } })
    expect(screen.queryByRole("alert")).toBeNull()
  }
)
