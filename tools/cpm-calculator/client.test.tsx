import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import CpmCalculator from "./client"
import { calculate } from "./core/cpm"
import m from "./messages/en.json"

afterEach(cleanup)
const sample = { cost: "300", cpm: "5", impressions: "60000" }

test("solves all three directions and keeps tiny prices visible", () => {
  for (const target of ["cpm", "cost", "impressions"] as const) {
    expect(
      calculate(target, { ...sample, [target]: "" }, "en").rounded?.toFixed()
    ).toBe(sample[target])
  }
  expect(
    calculate(
      "cpm",
      { ...sample, cost: "0,01", impressions: "20000000" },
      "de"
    ).rounded?.toFixed()
  ).toBe("0.0000005")
  expect(
    calculate("cost", { ...sample, cpm: "٠٫٥" }, "ar").rounded?.toFixed()
  ).toBe("30")
  expect(
    calculate(
      "impressions",
      { ...sample, cost: "1", cpm: "16" },
      "en"
    ).rounded?.toFixed()
  ).toBe("63")
  expect(
    calculate("cpm", { ...sample, cost: "1", impressions: "3" }, "en")
      .approximate
  ).toBe(true)
})

test("validates both operands and permits zero only where meaningful", () => {
  expect(
    calculate("cpm", { ...sample, impressions: "2.5", cost: "-2" }, "en").errors
  ).toEqual({ impressions: "countError", cost: "amountError" })
  expect(
    calculate("impressions", { ...sample, cpm: "0" }, "en").errors.cpm
  ).toBe("rateError")
  expect(
    calculate("cost", { ...sample, cpm: "0" }, "en").rounded?.isZero()
  ).toBe(true)
  expect(
    calculate("cpm", { ...sample, impressions: "0" }, "en").errors.impressions
  ).toBe("countError")
  expect(calculate("cpm", { ...sample, cost: "1.500" }, "de").errors.cost).toBe(
    "amountError"
  )
})

test("switches the unknown, recovers from invalid input and clears the result", () => {
  render(<CpmCalculator lang="en" messages={m} />)
  const button = (name: string) => screen.getByRole("button", { name })
  const status = () => screen.getByRole("status").textContent
  expect(status()).toContain(m.prompt)
  fireEvent.click(button(m.example))
  expect(status()).toContain(m.cpmResult + "5")
  fireEvent.click(button(m.impressions))
  const rate = screen.getByLabelText(m.cpm)
  fireEvent.change(rate, { target: { value: "0" } })
  expect(screen.getByText(m.rateError)).toBeTruthy()
  expect((button(m.copy) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.change(rate, { target: { value: "9" } })
  expect(status()).toContain("≈ 33,333")
  fireEvent.click(button(m.clear))
  expect(status()).toContain(m.prompt)
})

test("accepts locally grouped counts pasted from reports", () => {
  for (const [lang, impressions] of [
    ["en", "60,000"],
    ["de", "60.000"],
    ["fr", "60\u202f000"],
  ] as const) {
    expect(
      calculate("cpm", { ...sample, impressions }, lang).rounded?.toString()
    ).toBe("5")
  }
  expect(
    calculate("cpm", { ...sample, impressions: "6,00" }, "en").errors
      .impressions
  ).toBe("countError")
})
