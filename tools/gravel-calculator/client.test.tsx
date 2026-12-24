import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Input } from "./core/gravel"
import Calculator from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function calc(change: Partial<Input>, lang = "en") {
  return calculate({ ...example, ...change }, lang)
}
test("calculates metric orders and prices before display rounding", () => {
  const result = calc({ price: "50" }).result!
  expect(result.rows.map((row) => row.value)).toEqual([
    "1.1",
    "1.4387",
    "38.8461",
    "1.76",
    "1.9401",
    "1,760",
  ])
  expect(result.cost).toBe("88.00")
  expect(
    calc({ price: "1000", units: { ...example.units, price: "yd³" } }).result
      ?.cost
  ).toBe("1,438.75")
})
test("converts cubic yards at 100 pounds per cubic foot into short tons", () => {
  const change: Partial<Input> = {
    shape: "known",
    area: "9",
    depth: "36",
    density: "100",
    price: "10",
    extra: "",
    units: {
      ...example.units,
      area: "ft²",
      depth: "in",
      density: "lb/ft³",
      price: "ton",
    },
  }
  expect(calc(change).result?.rows[4]?.value).toBe("1.35")
  expect(calc(change).result?.cost).toBe("13.50")
  expect(calc({ ...change, density: "" }).result?.cost).toBeUndefined()
  expect(
    calc({ density: "", price: "30", units: { ...example.units, price: "m³" } })
      .result?.cost
  ).toBe("33.00")
})
test("supports local decimals, tiny quantities and invalid or missing fields", () => {
  expect(calc({ width: "4,5" }, "de").result?.rows[0]?.value).toBe("1,2375")
  expect(calc({ width: "٤" }, "ar").result?.rows[0]?.value).toBe("1.1")
  expect(
    calc({ length: "0.001", width: "0.001", depth: "0.1", extra: "0" }).result
      ?.rows[0]?.value
  ).toBe("0.000000001")
  for (const length of ["1e3", "x", "1,000", "1234567890123"])
    expect(calc({ length }).errors.length).toBe("invalid")
  for (const extra of ["101", "-1"])
    expect(calc({ extra }).errors.extra).toBe("percent")
  for (const key of ["width", "length", "depth"])
    expect(calc({ [key]: "" }).result).toBeNull()
  expect(calc({ shape: "known" }).result).toBeNull()
  expect(calc({ density: "0" }).errors.density).toBe("positive")
})
test("switches area mode, copies the estimate and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  change(m.price, "50")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Material cost: 88.00")
  )
  fireEvent.click(screen.getByLabelText(m.known))
  change(m.area, "20")
  change(m.price + " · " + m.unit, "m³")
  expect(screen.getByText("55.00")).toBeTruthy()
  change(m.depth, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  click(m.clear)
  await waitFor(() =>
    expect(document.activeElement).toBe(screen.getByLabelText(m.area))
  )
  click(m.example)
  expect(screen.getByText("1.76")).toBeTruthy()
})
test("rounds an exact half cent up even with a repeating yard conversion", () => {
  expect(
    calc({
      length: "1",
      width: "1",
      depth: "0.5",
      extra: "0",
      price: "1",
      units: { ...example.units, price: "m³" },
    }).result?.cost
  ).toBe("0.01")
  expect(
    calc({
      shape: "known",
      area: "93",
      depth: "6",
      extra: "0",
      price: "40.05",
      units: { ...example.units, area: "ft²", depth: "in", price: "yd³" },
    }).result?.cost
  ).toBe("68.98")
})
