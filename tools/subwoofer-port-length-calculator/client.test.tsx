import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, convert, ends, example } from "./core/port"
import Calculator from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("gives physical length per tube and total area with one and two ports", () => {
  const one = calculate(example, "en").result!
  expect(one.length).toBeCloseTo(31.1493877551, 9)
  expect(one.area).toBeCloseTo(25 * Math.PI, 10)
  expect(one.correction).toBeCloseTo(7.32)
  const two = calculate({ ...example, count: "2" }, "en").result!
  expect(two.area).toBeCloseTo(one.area * 2)
  expect(two.length).toBeCloseTo(2 * one.length + one.correction, 10)
})

test("inverts every end condition with mixed units and decimal commas", () => {
  for (const key of Object.keys(ends) as (keyof typeof ends)[]) {
    const input = {
      ...example,
      ends: key,
      volumeUnit: "ft³",
      volume: "1,75",
      diameterUnit: "mm",
      diameter: "１００",
    } as const
    const r = calculate(input, "de").result!
    expect(r.correction).toBeCloseTo(ends[key] * 10)
    const actual = calculate(
      {
        ...input,
        target: "frequency",
        lengthUnit: "in",
        length: String(r.length / 2.54),
      },
      "de"
    ).result!
    expect(actual.frequency).toBeCloseTo(35, 10)
  }
  expect(convert("2,5", 2.54, 1, "de")).toBe("6,35")
  expect(convert("", 1, 2.54, "en")).toBe("")
  expect(convert("2.5", 2.54, 1, "de")).toBe("6,35")
  expect(convert("1.000", 2.54, 1, "de")).toBe("1.000")
  expect(convert("2.5.1", 2.54, 1, "de")).toBe("2.5.1")
})
test("distinguishes invalid values, missing fields, and impossible length", () => {
  for (const count of ["0", "1.5", "101", "1e3", "a", "9".repeat(25)]) {
    expect(calculate({ ...example, count }, "en").invalid.count).toBe(true)
  }
  expect(calculate({ ...example, volume: "" }, "en")).toEqual({ invalid: {} })
  expect(calculate({ ...example, frequency: "100" }, "en").impossible).toBe(
    true
  )
  expect(
    calculate({ ...example, target: "frequency", length: "0" }, "en").invalid
      .length
  ).toBe(true)
})
test("switches solve direction and units, blocks stale results, copies and resets", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  screen.getByText("31.15 cm · 12.26 in")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("31.15 cm"))
  change(m.solve, "frequency")
  screen.getByText("35 Hz")
  change(m.length + " · " + m.unit, "in")
  change(m.length, "10")
  screen.getByText("37.95 Hz")
  change(m.ends, "both")
  screen.getByText("8.5 cm · 3.35 in")
  change(m.count, "1.5")
  screen.getByText(m.integer)
  expect(
    screen.getByRole("button", { name: m.copy }).hasAttribute("disabled")
  ).toBe(true)
  change(m.solve, "length")
  change(m.diameter, "-1")
  screen.getByText(m.positive)
  click(m.reset)
  change(m.frequency, "100")
  screen.getByText(m.impossible)
  change(m.frequency, "0.01")
  expect(screen.getAllByRole("definition")[0]!.textContent).toContain("E")
})

test("unit changes preserve entered values and zero-length tuning limits", () => {
  const limit = {
    ...example,
    volume: "141.375",
    diameter: "10.98",
    frequency: "50",
  }
  expect(calculate(limit, "en").impossible).toBe(true)
  expect(
    calculate({ ...limit, diameter: "10.98000001" }, "en").result!.length
  ).toBeGreaterThan(0)

  render(<Calculator lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const volumeUnit = m.volume + " · " + m.unit
  change(m.volume, "35")
  change(volumeUnit, "ft³")
  change(volumeUnit, "L")
  expect((screen.getByLabelText(m.volume) as HTMLInputElement).value).toBe("35")
  change(m.volume, "47.125")
  change(m.diameter, "5.2704")
  change(m.frequency, "60")
  screen.getByText(m.impossible)
  change(volumeUnit, "ft³")
  change(m.diameter + " · " + m.unit, "in")
  screen.getByText(m.impossible)
  change(m.diameter + " · " + m.unit, "cm")
  screen.getByDisplayValue("5.2704")
  screen.getByText(m.impossible)
})
