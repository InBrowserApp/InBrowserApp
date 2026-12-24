import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example } from "./core/charge"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const data = example("en")
test("charges for supplied energy rather than just the amount stored", () => {
  expect(calculate(data, "en").result).toMatchObject({
    time: "6 hr 40 min",
    drawn: "48",
    stored: "43.2",
    loss: "4.8",
    cost: "12.00",
  })
  expect(calculate(example("de"), "de").result?.stored).toBe("43,2")
  expect(
    calculate({ ...data, current: "٠", target: "١٠٠", price: "" }, "ar").result
      ?.cost
  ).toBeUndefined()
})
test("handles an already reached target, small changes and a full battery", () => {
  expect(calculate({ ...data, current: "80" }, "en").result).toMatchObject({
    time: "0 min",
    stored: "0",
    cost: "0.00",
  })
  expect(calculate({ ...data, target: "20.0001" }, "en").result).toMatchObject({
    time: "< 1 min",
    stored: "0.000072",
    cost: "0.00002",
  })
  expect(
    calculate(
      { ...data, current: "0", target: "100", efficiency: "100", price: "0" },
      "en"
    ).result
  ).toMatchObject({ time: "10 hr", loss: "0", cost: "0.00" })
})
test("rounds minutes only after calculating the full session and keeps exact cents", () => {
  const x = {
    ...data,
    capacity: "1",
    current: "0",
    target: "100",
    power: "1",
    efficiency: "100",
    price: "1.005",
  }
  expect(calculate(x, "en").result).toMatchObject({
    time: "1 hr",
    cost: "1.01",
  })
  expect(calculate({ ...x, target: "99.9" }, "en").result?.time).toBe("1 hr")
  expect(calculate({ ...x, target: "50" }, "en").result?.time).toBe("30 min")
})
test("rejects invalid rates, ranges and non-decimal input", () => {
  expect(
    calculate(
      {
        capacity: "-2",
        current: "-1",
        target: "101",
        power: "0",
        efficiency: "0",
        price: "-1",
      },
      "en"
    ).errors
  ).toEqual({
    capacity: "positive",
    current: "percent",
    target: "percent",
    power: "positive",
    efficiency: "efficiencyError",
    price: "priceError",
  })
  expect(
    calculate(
      {
        ...data,
        capacity: "1e2",
        current: "bad",
        power: "bad",
        efficiency: "101",
        price: "bad",
      },
      "en"
    ).result
  ).toBeUndefined()
  for (const k of ["capacity", "power", "current", "target", "efficiency"])
    expect(calculate({ ...data, [k]: "" }, "en").result).toBeUndefined()
  expect(
    calculate({ ...data, efficiency: "x" }, "en").errors.efficiency
  ).toBeTruthy()
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const change = (label: string, value: string) =>
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
test("keeps time visible when only the price is wrong and resets the session", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Energy supplied: 48 kWh")
  )
  change(m.price, "-5")
  expect(screen.getByRole("alert").textContent).toBe(m.priceError)
  expect(screen.getByText("6 hr 40 min")).toBeTruthy()
  expect(screen.queryByText(m.cost)).toBeNull()
  change(m.price, "")
  change(m.target, "10")
  expect(screen.getByRole("alert").textContent).toBe(m.order)
  expect(screen.queryByText(m.empty)).toBeNull()
  change(m.target, "\u202e80")
  expect(screen.getByText("20% → 80%")).toBeTruthy()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.capacity))
  click(m.example)
  expect(screen.getByText("12.00")).toBeTruthy()
})
test("isolates copied units in RTL text", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="he" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("\u2067"))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206648 kWh\u2069")
  )
})

test("preserves the visual order of Arabic-Indic percentages on copy", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="ar" messages={m} />)
  change(m.current, "٢٠")
  change(m.target, "٨٠")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2066٢٠%\u2069 → \u2066٨٠%\u2069")
  )
})

test.each([
  [29, "< 1 min"],
  [30, "1 min"],
  [3570, "1 hr"],
] as const)("rounds %i seconds to the nearest minute", (seconds, expected) => {
  const input = {
    ...data,
    capacity: String(seconds / 100),
    current: "0",
    target: "100",
    efficiency: "100",
    power: "36",
  }
  expect(calculate(input, "en").result?.time).toBe(expected)
})
