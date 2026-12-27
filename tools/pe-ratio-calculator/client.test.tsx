import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, blank, example } from "./core/valuation"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(p: Partial<typeof blank> = {}, lang = "en") {
  return calculate({ ...example, ...p }, lang)
}
test("divides the same price by reported and forecast EPS", () => {
  expect(solve().result).toEqual({
    past: { multiple: "20×", yield: "5%" },
    future: { multiple: "15×", yield: "6.6667%" },
  })
})
test("allows just one period but needs a price and an EPS", () => {
  expect(calculate(blank, "en").result).toBeUndefined()
  expect(solve({ past: "", future: "" }).result).toBeUndefined()
  expect(solve({ past: "" }).result?.future?.multiple).toBe("15×")
  expect(solve({ future: "" }).result?.past?.multiple).toBe("20×")
})
test("reports losses and zero separately while retaining the signed yield", () => {
  expect(solve({ past: "−3", future: "-0" }).result).toEqual({
    past: { note: "loss", yield: "-5%" },
    future: { note: "zero", yield: "0%" },
  })
})
test("rejects invalid numbers, nonpositive prices and ambiguous grouping", () => {
  expect(solve({ price: "0", past: "1e6", future: "xx" }).errors).toEqual({
    price: "positive",
    past: "invalid",
    future: "invalid",
  })
  expect(solve({ past: "1,234" }).result?.past).toBeUndefined()
  expect(solve({ future: "9".repeat(16) }).result?.future).toBeUndefined()
})
test("uses local decimals and keeps tiny ratios distinct from zero", () => {
  expect(
    solve({ price: "６０，５", past: "3,025" }, "de").result?.past?.yield
  ).toBe("5 %")
  expect(
    solve({ price: "1", past: "10000000", future: "0.00000001" }).result
  ).toMatchObject({
    past: { multiple: "1E-7×" },
    future: { yield: "1E-6%" },
  })
})
test("clears stale valuations and resets price focus", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  screen.getByText("20×")
  fireEvent.change(screen.getByLabelText(m.past), { target: { value: "-3" } })
  screen.getByText(m.loss)
  screen.getByText("15×")
  fireEvent.change(screen.getByLabelText(m.price), { target: { value: "0" } })
  screen.getByText(m.positive)
  expect(screen.queryByText("15×")).toBeNull()
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  fireEvent.click(screen.getByText(m.clear))
  expect(document.activeElement).toBe(screen.getByLabelText(m.price))
})
test.each(["en", "he"])(
  "copies only the entered periods with context in %s",
  async (lang) => {
    const writeText = vi.fn()
    vi.stubGlobal("navigator", { clipboard: { writeText } })
    render(<Client lang={lang} messages={m} />)
    fireEvent.click(screen.getByText(m.example))
    fireEvent.change(screen.getByLabelText(m.future), { target: { value: "" } })
    fireEvent.click(screen.getByText(m.copy))
    await screen.findByText(m.copied)
    const text = writeText.mock.calls[0]![0]
    expect(text).toContain(lang === "he" ? "\u206620×\u2069" : "20×")
    expect(text).not.toContain(m.forward)
  }
)

test("preserves valid earnings but prevents copying incomplete results", () => {
  expect(solve({ past: "９".repeat(500000) }).errors.past).toBe("invalid")
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(screen.getByLabelText(m.future), {
    target: { value: "1,000" },
  })
  screen.getByText(m.invalid)
  screen.getByText("20×")
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
})
