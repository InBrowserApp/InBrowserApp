import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { test, expect, afterEach } from "vitest"
import Calculator from "./client"
import { calculate, example, type InputValues } from "./core/dscr"
import m from "./messages/en.json"

afterEach(cleanup)
function annual(values: Partial<InputValues> = {}) {
  return calculate(
    { ...example("en"), debt: "54000", ...values },
    "annual",
    "en"
  )
}

test("matches annual obligations and 12 equal payments", () => {
  const result = annual().result
  expect(result).toEqual({
    ratio: "1.33×",
    met: true,
    target: "1.25×",
    income: "72,000.00",
    service: "54,000.00",
    cash: "18,000.00",
    minimum: "67,500.00",
    maximum: "4,800.00",
  })
  expect(calculate(example("en"), "monthly", "en").result).toEqual(result)
  expect(calculate(example("de"), "monthly", "de").result?.ratio).toBe("1,33×")
})

test("uses exact comparisons near target, break-even and zero", () => {
  expect(annual({ income: "67499.99" }).result).toMatchObject({
    met: false,
    ratio: "< 1.25×",
  })
  expect(annual({ income: "67500" }).result).toMatchObject({
    met: true,
    ratio: "1.25×",
  })
  expect(annual({ income: "54000.01" }).result?.ratio).toBe("> 1.00×")
  expect(annual({ income: "−0.01" }).result).toMatchObject({
    met: false,
    ratio: "< 0.00×",
    maximum: null,
  })
  expect(annual({ income: "0" }).result).toMatchObject({
    ratio: "0.00×",
    maximum: null,
  })
})

test("rounds the required income up and payment ceiling down", () => {
  expect(annual({ income: "100", debt: "80.01" }).result).toMatchObject({
    minimum: "100.02",
    maximum: "6.66",
    met: false,
  })
  expect(
    annual({
      income: "999999999999.99",
      debt: "999999999999.99",
      target: "999.99",
    }).result?.minimum
  ).toBe("999,989,999,999,990.01")
})

test("rejects malformed or missing values and nonpositive debt", () => {
  expect(annual({ debt: "" })).toEqual({ errors: {} })
  expect(annual({ debt: "-1", income: "1,00", target: "0" }).errors).toEqual({
    debt: "positive",
    income: "invalid",
    target: "targetError",
  })
  expect(
    annual({ debt: "1e3", income: "1000000000000", target: "1.299" }).errors
  ).toEqual({ debt: "invalid", income: "invalid", target: "targetError" })
  expect(annual({ debt: "2".repeat(33), target: "1000" }).errors).toEqual({
    debt: "invalid",
    target: "targetError",
  })
})

test("recalculates on period change, clears stale copy actions and resets the example", () => {
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const fill = (name: string, value: string) =>
    fireEvent.change(screen.getByRole("textbox", { name }), {
      target: { value },
    })
  click(m.annual)
  expect(screen.getByText("16.00×")).toBeTruthy()
  fill(m.income, "-10")
  expect(screen.getByText(m.none)).toBeTruthy()
  fill(m.debt, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByRole("button", { name: m.copy })).toBeNull()
  click(m.reset)
  expect(screen.getByText("1.33×")).toBeTruthy()
  expect(
    screen.getByRole("button", { name: m.monthly }).getAttribute("aria-pressed")
  ).toBe("true")
})

test("supports right-to-left results", () => {
  render(<Calculator lang="he" messages={m} />)
  expect(screen.getByText("1.33×")).toBeTruthy()
})

test("accepts displayed amounts pasted back into either money field", () => {
  for (const lang of ["en", "de", "fr", "hi", "ar"]) {
    const values = example(lang)
    const base = calculate(values, "monthly", lang).result!
    const income = calculate(
      { ...values, income: base.minimum },
      "monthly",
      lang
    )
    const payment = calculate(
      { ...values, debt: base.maximum! },
      "monthly",
      lang
    )
    expect(income.result?.ratio).toBe(base.target)
    expect(payment.result?.ratio).toBe(base.target)
  }
  expect(annual({ target: "0,001" }).errors.target).toBe("targetError")
})
