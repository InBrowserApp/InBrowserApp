import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Calculator from "./client"
import { calculate, measurements } from "./skirt"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("marks both cuts from the pivot, on opposite sides of the finished length", () => {
  const { inner, outer, sweep, radius } = calculate(
    measurements(true),
    "half",
    "cm",
    "en"
  ).result!
  expect(radius).toBeCloseTo(22.91831, 5)
  expect(inner).toBeCloseTo(21.92)
  expect(outer).toBeCloseTo(84.92)
  expect(outer - inner).toBeCloseTo(63)
  expect(sweep).toBeCloseTo(260.5)
})

test("the same full waist fits all four sectors without allowances", () => {
  const input = measurements(false)
  input.waist.text = String(60 * Math.PI)
  input.length.text = "10"
  for (const [style, r] of [
    ["quarter", 120],
    ["half", 60],
    ["threeQuarter", 40],
    ["full", 30],
  ] as const) {
    const { inner, outer, sweep } = calculate(input, style, "cm", "en").result!
    expect(inner).toBeCloseTo(r)
    expect(outer).toBeCloseTo(r + 10)
    expect(sweep).toBeCloseTo((60 * Math.PI * (r + 10)) / r)
  }
})

test("uses the original measurement when other fields are edited in inches", () => {
  const input = {
    ...measurements(true),
    length: { text: "20", unit: "in" as const },
  }
  const cm = calculate(input, "full", "cm", "en")
  const inches = calculate(input, "full", "in", "en")
  expect(cm.display.length).toBe("50.8")
  expect(inches.display.waist).toBe("28.3465")
  expect(inches.result!.outer * 2.54).toBeCloseTo(72 / (2 * Math.PI) + 52.8, 10)
  expect(cm.result!.sweep).toBeCloseTo(inches.result!.sweep * 2.54, 10)
})

test("accepts localized decimals and rejects grouping and non-measurements", () => {
  const input = measurements(true)
  for (const [lang, text] of [
    ["de", "1,5"],
    ["ar", "١٫٥"],
    ["ja", "１．５"],
    ["hi", "१.५"],
  ] as const) {
    input.seam.text = text
    const r = calculate(input, "half", "cm", lang).result!
    expect(r.radius - r.inner).toBeCloseTo(1.5)
  }
  for (const text of ["-1", "1e1", "2,000", "0.5 in", "NaN"]) {
    input.seam.text = text
    input.length.text = "0"
    expect(calculate(input, "half", "cm", "en").errors).toEqual({
      seam: "nonnegative",
      length: "positive",
    })
  }
})

test("an allowance that reaches the pivot invalidates only the affected pattern", () => {
  const input = measurements(true)
  input.seam.text = "15"
  const full = calculate(input, "full", "cm", "en")
  expect(full.errors.seam).toBe("tooLarge")
  expect(full.result).toBeUndefined()
  expect(calculate(input, "half", "cm", "en").result!.inner).toBeCloseTo(7.92)
  input.waist.text = ""
  expect(calculate(input, "half", "cm", "en").result).toBeUndefined()
})

test("copies a cutting note, recovers from errors and restores the example", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Hem cutting radius · 84.92 cm")
  )
  fireEvent.click(screen.getByRole("radio", { name: /Full circle/ }))
  expect(screen.getByText("10.46 cm")).toBeDefined()
  const seam = screen.getByLabelText(/Waist seam allowance/)
  fireEvent.change(seam, { target: { value: "12" } })
  expect(screen.getByRole("alert").textContent).toContain(m.tooLarge)
  expect(screen.getByRole("alert").textContent).toContain("11.46 cm")
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.change(seam, { target: { value: "" } })
  expect(screen.getAllByText("11.46 cm")).toHaveLength(2)
  click(m.clear)
  expect(screen.getByText(m.prompt)).toBeDefined()
  expect(document.activeElement).toBe(screen.getByLabelText(/Finished waist/))
  click(m.example)
  expect(screen.getByText("21.92 cm")).toBeDefined()
})

test("pasted direction overrides cannot reverse the displayed or copied waist", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Calculator lang="en" messages={m} />)
  const waist = screen.getByLabelText<HTMLInputElement>(/Finished waist/)
  fireEvent.change(waist, { target: { value: "\u202e27\u202c" } })
  expect(waist.value).toBe("27")
  expect(screen.getByText("7.59 cm")).toBeDefined()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Finished waist circumference · 27 cm")
  )
})
