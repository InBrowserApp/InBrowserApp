import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { example, calculate, type Field } from "./core/dough"
import PizzaDoughCalculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function calc(changes: Partial<Record<Field, string>> = {}, resize = false) {
  return calculate({ ...example("en"), ...changes }, resize, "en")
}

test("derives the ingredient list from flour percentages", () => {
  expect(calc().result).toEqual({
    count: "4",
    ball: "250",
    total: "1,000",
    flour: "596.3",
    water: "387.6",
    salt: "14.91",
    yeast: "1.19",
    oil: "0",
  })
  expect(
    calc({
      count: "2",
      ball: "429",
      hydration: "66.5",
      salt: "2",
      yeast: "0.1",
      oil: "3",
    }).result
  ).toMatchObject({
    flour: "500",
    water: "332.5",
    salt: "10",
    yeast: "0.5",
    oil: "15",
  })
})
test("scales by diameter squared without rounding each ball first", () => {
  expect(calc({}, true).result).toMatchObject({ ball: "360", total: "1,440" })
  expect(
    calc({ count: "9", original: "12", target: "10" }, true).result
  ).toMatchObject({ ball: "173.61", total: "1,562.5" })
  expect(calc({ original: "0", target: "-5" }).result).toEqual(calc().result)
})
test("accepts decimal commas and keeps tiny yeast amounts visible", () => {
  expect(calculate(example("de"), false, "de").result?.salt).toBe("14,91")
  expect(calc({ yeast: "0.0001" }).result?.yeast).toBe("0.000597")
})
test("validates every active field without leaving a stale recipe", () => {
  expect(calc({ ball: "" })).toEqual({ errors: {} })
  expect(
    calc(
      {
        count: "1.5",
        ball: "0",
        original: "bad",
        target: "1e3",
        oil: "-1",
        hydration: "-1",
        salt: "1234567890123",
      },
      true
    )
  ).toEqual({
    errors: {
      count: "integer",
      ball: "positive",
      original: "invalid",
      target: "invalid",
      oil: "nonnegative",
      hydration: "positive",
      salt: "invalid",
    },
  })
})
test("preserves diameter edits while toggling and restores defaults on reset", () => {
  render(<PizzaDoughCalculator lang="en" messages={m} />)
  const toggle = screen.getByRole("checkbox", { name: m.resize })
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    false
  )
  fireEvent.click(toggle)
  expect(screen.getByText("4 × 360 g")).toBeTruthy()
  const edit = (label: RegExp, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  edit(/New diameter/, "")
  expect(screen.getByText(m.prompt)).toBeTruthy()
  expect(screen.getByRole("button", { name: m.copy })).toHaveProperty(
    "disabled",
    true
  )
  edit(/New diameter/, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.note)).toBeNull()
  fireEvent.click(toggle)
  expect(screen.getByText("4 × 250 g")).toBeTruthy()
  fireEvent.click(toggle)
  expect(screen.getByLabelText(/New diameter/)).toHaveProperty("value", "-1")
  fireEvent.click(screen.getByRole("button", { name: m.reset }))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(toggle.getAttribute("aria-checked")).toBe("false")
  fireEvent.click(toggle)
  expect(screen.getByText("1,440 g")).toBeTruthy()
})

test("copies complete quantities in reading order on RTL pages", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<PizzaDoughCalculator lang="he" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u20664 × 250 g\u2069")
  )
})

test("normalizes negative zero and rounds half a hundredth up", () => {
  expect(
    calc({ ball: "250.005", oil: "-0", yeast: "-0.00" }).result
  ).toMatchObject({ ball: "250.01", total: "1,000.02", oil: "0", yeast: "0" })
})
