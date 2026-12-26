import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import {
  calculate,
  display,
  example,
  type Inputs,
  type Unit,
} from "./core/paper"
import m from "./messages/en.json"

const length = (text: string, unit: Unit = "mm") => ({ text, unit })
const run = (changes: Partial<Inputs>, lang = "en") =>
  calculate({ ...example, ...changes }, lang)
test("uses unrounded A4 dimensions for stack and area", () => {
  const r = run({}).result!
  expect(r.single.toString()).toBe("4.9896")
  expect(r.total.toString()).toBe("2494.8")
  expect(r.kg.toString()).toBe("2.4948")
  expect(r.lb.toNumber()).toBeCloseTo(5.500092517, 8)
  expect(r.oz.toNumber()).toBeCloseTo(88.00148027, 7)
  expect(r.area.toString()).toBe("31.185")
})
test("matches Letter and mixed original dimensions after unit switches", () => {
  const preset = run({ size: "US Letter", gsm: "90", sheets: "100" }).result!
  expect(preset.total.toString()).toBe("542.90214")
  const custom = run(
    {
      size: "custom",
      width: length("8,5", "in"),
      height: length("27,94", "cm"),
      gsm: "90",
      sheets: "100",
    },
    "fr"
  )
  expect(custom.result?.total.eq(preset.total)).toBe(true)
  expect(display(length("8,5", "in"), "mm", "fr")).toBe("215,9")
  expect(display(length("297"), "mm", "en")).toBe("297")
  expect(display(length(""), "in", "en")).toBe("")
})
test("keeps invalid custom dimensions out of standard sizes", () => {
  const width = length("-2")
  expect(run({ width }).result).toBeDefined()
  expect(run({ size: "custom", width }).invalid.width).toBe(true)
  expect(run({ size: "custom", height: length("") }).result).toBeUndefined()
  expect(run({ gsm: "" }).result).toBeUndefined()
  expect(run({ sheets: "" }).invalid.sheets).toBe(false)
  for (const sheets of [
    "1.1",
    "-1",
    "0",
    "abc",
    "1e2",
    "1".repeat(13),
    "1".repeat(22),
  ])
    expect(run({ sheets }).invalid.sheets).toBe(true)
})
test("supports native and fullwidth numerals", () => {
  expect(run({ gsm: "๘๐" }, "th").result?.total.toString()).toBe("2494.8")
  expect(run({ sheets: "５００" }, "ja").result?.total.toString()).toBe(
    "2494.8"
  )
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("copies results, preserves original sizes and resets", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("2,494.8 g"))
  fireEvent.change(screen.getByLabelText(m.size), {
    target: { value: "custom" },
  })
  const unit = screen.getByLabelText(m.unit)
  fireEvent.change(unit, { target: { value: "in" } })
  expect(screen.getByText("2,494.8 g")).toBeTruthy()
  fireEvent.change(unit, { target: { value: "mm" } })
  expect(screen.getByDisplayValue("210")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(m.sheets), {
    target: { value: "1.5" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.whole)
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.queryByLabelText(m.unit)).toBeNull()
  expect(screen.getByText("2,494.8 g")).toBeTruthy()
})
test("starts custom sizing from the last preset and retains later edits", () => {
  render(<Client lang="de" messages={m} />)
  expect(screen.getByText("A0 · 841 × 1189 mm")).toBeTruthy()
  const change = (value: string) =>
    fireEvent.change(screen.getByLabelText(m.size), { target: { value } })
  change("US Letter")
  change("custom")
  const width = screen.getByDisplayValue("8,5")
  fireEvent.change(width, { target: { value: "7,5" } })
  change("A3")
  change("custom")
  expect(screen.getByDisplayValue("7,5")).toBeTruthy()
  expect(screen.getByDisplayValue("11")).toBeTruthy()
})
