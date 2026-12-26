import { afterEach, test, expect } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, sample } from "./core/batch"
import messages from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)
test("splits the full batch before rounding on both bases", () => {
  const wax = calculate(sample, "waxBasis", "en").result!
  expect(wax.each.wax.toFixed(3)).toBe("166.667")
  expect(wax.all.wax.toFixed()).toBe("1000")
  expect(wax.all.oil.toFixed()).toBe("80")
  expect(wax.equivalent.toFixed(4)).toBe("0.0741")
  const blend = calculate(sample, "blendBasis", "en").result!
  expect(blend.all.wax.toFixed()).toBe("993.6")
  expect(blend.all.oil.toFixed()).toBe("86.4")
  expect(blend.equivalent.toFixed(4)).toBe("0.0870")
})
test("accepts fractional ounces and unscented batches across locales", () => {
  for (const [lang, fill] of [
    ["ar", "٧.٥"],
    ["th", "๗.๕"],
    ["de", "７，５"],
  ] as const) {
    const r = calculate(
      { ...sample, fill, rate: "0" },
      "waxBasis",
      lang
    ).result!
    expect(r.all.wax.toFixed()).toBe("45")
    expect(r.each.oil.toFixed()).toBe("0")
  }
})
test("rejects invalid counts, weights and percentages and allows clearing", () => {
  for (const rate of ["-1", "100", "1e2", "1".repeat(25), "oops"]) {
    expect(
      calculate({ count: "2.5", fill: "0", rate }, "waxBasis", "en")
    ).toEqual({ errors: { count: true, fill: true, rate: true } })
  }
  expect(calculate({ ...sample, count: "" }, "waxBasis", "en")).toEqual({
    errors: {},
  })
  expect(calculate({ ...sample, fill: "" }, "waxBasis", "en")).toEqual({
    errors: {},
  })
})
test("updates the table and equivalent percentage, hides stale outputs and restores the example", () => {
  render(<Client lang="en" messages={messages} />)
  const click = (name: string) => fireEvent.click(screen.getByText(name))
  const rate = screen.getByLabelText(messages.rate)
  screen.getByText("1,000")
  click(messages.blendBasis)
  screen.getByText("993.6")
  screen.getByText("8.7%")
  fireEvent.change(rate, { target: { value: "100" } })
  screen.getByText(messages.rateError)
  expect(screen.queryByText("993.6")).toBeNull()
  fireEvent.change(rate, { target: { value: "0.0001" } })
  screen.getByText("< 0.001")
  screen.getByText("< 0.01%")
  fireEvent.change(rate, { target: { value: "0" } })
  screen.getByText("0%")
  click(messages.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(messages.count))
  click(messages.example)
  screen.getByText("7.41%")
})

test("balances display ties in each column without scaling rounded weights", () => {
  render(<Client lang="en" messages={messages} />)
  fireEvent.click(screen.getByText(messages.blendBasis))
  for (const label of [messages.fill, messages.rate])
    fireEvent.change(screen.getByLabelText(label), { target: { value: "7.5" } })
  const cells = screen.getByRole("table").querySelectorAll("tbody td")
  expect(Array.from(cells, (c) => c.textContent)).toEqual([
    "6.937",
    "41.625",
    "0.563",
    "3.375",
    "7.5",
    "45",
  ])
})
