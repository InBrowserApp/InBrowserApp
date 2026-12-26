import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Calculator from "./client"
import { calculate, families, ohms, parts } from "./resistors"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

test("uses the preferred values across seven decades, including both endpoints", () => {
  for (const family of families) {
    const values = parts(family)
    expect(new Set(values).size).toBe(family * 7 + 1)
    expect(values[0]).toBe(100n)
    expect(values.at(-1)).toBe(1000000000n)
  }
  expect(parts(6).slice(0, 7)).toEqual([
    100n,
    150n,
    220n,
    330n,
    470n,
    680n,
    1000n,
  ])
  expect(parts(96).slice(94, 98)).toEqual([953n, 976n, 1000n, 1020n])
  expect(ohms(1e6, "en")).toBe("1 MΩ")
})

test("picks balanced exact pairs, compares decimal targets precisely and allows equal parts", () => {
  const reference = calculate("250", "Ω", 24, "en")
  expect(reference).toEqual([
    { mode: "single", a: 240, b: 0, resistance: 240, error: -0.04 },
    { mode: "series", a: 120, b: 130, resistance: 250, error: 0 },
    { mode: "parallel", a: 300, b: 1500, resistance: 250, error: 0 },
  ])
  expect(calculate("０，２５", "kΩ", 24, "de")).toEqual(reference)
  expect(calculate("٠٫٠٠٠٢٥", "MΩ", 24, "ar")).toEqual(reference)
  expect(calculate("1", "Ω", 96, "en")).toMatchObject([
    { a: 1 },
    { a: 1, b: 1, error: 1 },
    { a: 2, b: 2, error: 0 },
  ])
  expect(calculate("10", "MΩ", 24, "en")).toMatchObject([
    { a: 1e7 },
    { error: 0 },
    { a: 1e7, b: 1e7, error: -0.5 },
  ])
  expect(calculate("254.99999999999999999", "Ω", 24, "en")?.[0]).toMatchObject({
    a: 240,
  })
  expect(calculate("255.00000000000000001", "Ω", 24, "en")?.[0]).toMatchObject({
    a: 270,
  })
})

test("rejects grouped, invalid and out-of-range inputs", () => {
  for (const value of [
    "1,000",
    "0",
    "1e6",
    "0.9999",
    "10000000.000000000001",
    "-1",
    "2k",
    "0".repeat(25),
  ])
    expect(calculate(value, "Ω", 6, "en")).toBe("invalid")
  expect(calculate(" ", "Ω", 6, "en")).toBeNull()
})

test("copies the comparison, updates both selectors, clears and restores the example", async () => {
  const write = vi.spyOn(navigator.clipboard, "writeText").mockResolvedValue()
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  const change = (label: string, value: string) =>
    fireEvent.change(screen.getByLabelText(label), { target: { value } })
  click(m.copy)
  expect(write).toHaveBeenCalledWith(
    expect.stringContaining("300 Ω ∥ 1.5 kΩ → 250 Ω (0%)")
  )
  await screen.findByText(m.copied)
  change(m.family, "12")
  change(m.unit, "kΩ")
  change(m.target, "1.5")
  screen.getByText("1.5 kΩ")
  change(m.unit, "MΩ")
  screen.getByText("1.5 MΩ")
  change(m.target, "15")
  screen.getByText(m.invalid)
  expect(screen.queryByText(m.series)).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  screen.getByText("270 Ω")
})
