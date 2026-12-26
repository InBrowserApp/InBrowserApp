import { afterEach, expect, test, vi } from "vitest"
import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import Client from "./client"
import { calculate, example, type Inputs } from "./core/power"
import m from "./messages/en.json"
const run = (changes: Partial<Inputs>, lang = "en") =>
  calculate({ ...example, ...changes }, lang)
test("computes RMS output per channel and converts the rating", () => {
  const result = run({}).result!
  expect(result.required).toBe(1)
  expect(result.voltage).toBeCloseTo(0.17888544, 7)
  expect(result.current).toBeCloseTo(5.59016994, 7)
  expect(result.equivalent).toBeCloseTo(114.9485002, 6)
  expect(result.level).toBe(100)
})
test("uses voltage sensitivity at the specified load", () => {
  const result = run({ reference: "dB/V" }).result!
  expect(result.voltage).toBeCloseTo(1, 12)
  expect(result.required).toBeCloseTo(31.25, 12)
  expect(result.current).toBeCloseTo(31.25, 12)
  expect(result.equivalent).toBeCloseTo(85.0514998, 6)
  expect(
    run({
      reference: "dB/V",
      sensitivity: "97",
      impedance: "300",
      target: "97",
      headroom: "",
    }).result?.voltage
  ).toBeCloseTo(1, 12)
})
test("blank headroom is zero and localized decimals work", () => {
  expect(run({ headroom: "" }).result?.required).toBeCloseTo(0.01, 12)
  expect(run({ headroom: "19,5", target: "80,5" }, "fr").result?.required).toBe(
    1
  )
  expect(run({ sensitivity: "１００．０" }, "ja").result?.required).toBe(1)
  expect(run({ impedance: "๓๒" }, "th").result?.required).toBe(1)
})
test("required blanks and invalid readings produce no output", () => {
  for (const key of ["sensitivity", "impedance", "target"])
    expect(run({ [key]: "" }).result).toBeUndefined()
  for (const raw of ["0", "-1", "x", "1e2", "0.01", "100001", "2".repeat(21)])
    expect(run({ impedance: raw }).invalid.impedance).toBe(true)
  expect(
    run({ sensitivity: "201", headroom: "61", target: "-5" }).invalid
  ).toEqual({
    sensitivity: true,
    impedance: false,
    target: true,
    headroom: true,
  })
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("changes reference without rewriting the spec, copies and resets", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "dB/V" } })
  expect(screen.getByText("31.25 mW")).toBeTruthy()
  fireEvent.click(screen.getByText(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("32 Ω"))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("85.05 dB/mW"))
  fireEvent.change(screen.getByLabelText(/Impedance/), {
    target: { value: "0" },
  })
  expect(screen.getByRole("alert").textContent).toBe(m.impedanceError)
  expect(screen.queryByText(m.copy)).toBeNull()
  fireEvent.click(screen.getByText(m.reset))
  expect(screen.getByText("1 mW")).toBeTruthy()
})
test("accepts ungrouped impedance limits in decimal-comma locales", () => {
  expect(run({ impedance: "100000" }, "de").result?.voltage).toBe(10)
  expect(run({ impedance: "0,1" }, "de").result?.voltage).toBe(0.01)
  expect(run({ impedance: "100.000" }, "de").invalid.impedance).toBe(true)
})
test("retains the sign and magnitude for a small sensitivity difference", () => {
  render(<Client lang="en" messages={m} />)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "dB/V" } })
  fireEvent.change(screen.getByLabelText(m.sensitivity), {
    target: { value: "14.948" },
  })
  expect(screen.getByText("-0.0005002 dB/mW")).toBeTruthy()
})
