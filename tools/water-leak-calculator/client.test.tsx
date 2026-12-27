import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import WaterLeakCalculator from "./client"
import { calculate, examples } from "./leak"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("projects a drip per second without compounding rounded daily figures", () => {
  expect(calculate("drips", examples.drips, "2.50", "m³", "en").result).toEqual(
    [
      {
        period: "day",
        liters: "21.6 L",
        gallons: "5.71 US gal",
        cost: "0.054",
      },
      {
        period: "month",
        liters: "648 L",
        gallons: "171.18 US gal",
        cost: "1.62",
      },
      {
        period: "year",
        liters: "7,884 L",
        gallons: "2,082.73 US gal",
        cost: "19.71",
      },
    ]
  )
})
test("uses exact US gallons and cubic feet for usage charges", () => {
  for (const [unit, quantity] of [
    ["1000 US gal", "3785411.784"],
    ["100 ft³", "2831684.6592"],
  ] as const) {
    const out = calculate(
      "volume",
      { quantity, seconds: "86400" },
      "1.125",
      unit,
      "en"
    )
    expect(out.result?.[0]?.cost).toBe("1.13")
  }
  expect(
    calculate("volume", examples.volume, "", "m³", "de").result?.[0]
  ).toEqual({
    period: "day",
    liters: "28,8 L",
    gallons: "7,61 US gal",
    cost: undefined,
  })
})
test("handles local decimal input, zero, very small readings and incomplete data", () => {
  expect(
    calculate("volume", { quantity: "１，５", seconds: "10" }, "0", "m³", "de")
      .result?.[0]?.cost
  ).toBe("0,00")
  expect(
    calculate("drips", { quantity: "0", seconds: "1" }, "1", "m³", "en")
      .result?.[0]?.liters
  ).toBe("0 L")
  expect(
    calculate(
      "volume",
      { quantity: "0.00000001", seconds: "86400" },
      "",
      "m³",
      "en"
    ).result?.[0]?.liters
  ).toBe("1.0000e-11 L")
  for (const [mode, quantity, seconds, price, error] of [
    [
      "drips",
      "-1",
      "0",
      "-1",
      { quantity: "whole", seconds: "positive", price: "nonnegative" },
    ],
    ["drips", "abc", "", "", { quantity: "whole" }],
    ["drips", "1.5", "", "", { quantity: "whole" }],
    ["volume", "-1", "2", "no", { quantity: "nonnegative", price: "number" }],
    [
      "volume",
      "1e9",
      "x",
      "9".repeat(25),
      { quantity: "number", seconds: "number", price: "tooLong" },
    ],
    ["drips", "1", "", "", {}],
  ] as const)
    expect(calculate(mode, { quantity, seconds }, price, "m³", "en")).toEqual({
      errors: error,
    })
})
test("keeps each sample, copies the chosen rate and restores a cleared example", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<WaterLeakCalculator lang="en" messages={m} />)
  const edit = (key: string, value: string) =>
    fireEvent.change(screen.getByLabelText(key), { target: { value } })
  edit(m.count, "120")
  edit(m.price, "-2")
  expect(screen.getByRole("alert").textContent).toBe(m.nonnegative)
  expect(screen.getByText("43.2 L")).toBeDefined()
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  edit(m.price, "5")
  fireEvent.change(screen.getByRole("combobox"), {
    target: { value: "100 ft³" },
  })
  fireEvent.click(screen.getByText(m.volume))
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("5 / 100 ft³")
    )
  )
  fireEvent.click(screen.getByText(m.drips))
  expect(screen.getByText("43.2 L")).toBeDefined()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.prompt)).toBeDefined()
  expect(document.activeElement).toBe(screen.getByLabelText(m.count))
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("21.6 L")).toBeDefined()
})
test("isolates units from surrounding right-to-left labels when copying", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<WaterLeakCalculator lang="ar" messages={m} />)
  fireEvent.change(screen.getByLabelText(m.price), { target: { value: "2" } })
  fireEvent.click(screen.getByText(m.copy))
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(
      expect.stringContaining("\u20662 / m³\u2069")
    )
  )
})
test("shows the local decimal separator and restores costs after correction", () => {
  render(<WaterLeakCalculator lang="de" messages={m} />)
  const price = screen.getByLabelText(m.price)
  fireEvent.change(price, { target: { value: "2.5" } })
  expect(screen.getByRole("alert").textContent).toContain("2,5")
  expect(screen.getByText("21,6 L")).toBeDefined()
  fireEvent.change(price, { target: { value: "2,5" } })
  expect(screen.getByText("19,71")).toBeDefined()
  expect(screen.getByText(m.copy).closest("button")!.disabled).toBe(false)
})
