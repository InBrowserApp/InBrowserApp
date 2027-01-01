import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, test, expect, vi } from "vitest"
import { calculate, example } from "./core/pad"
import Client from "./client"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
test("matches the 8-ohm 6 dB design and conserves power", () => {
  const r = calculate({ ...example, loss: "６，０" }, "design", "de").result!
  expect(r.series).toBeCloseTo(3.990502, 6)
  expect(r.shunt).toBeCloseTo(8.038082, 6)
  expect(r.loss).toBeCloseTo(6, 12)
  expect(r.input).toBeCloseTo(8, 12)
  expect(r.heat.series).toBeCloseTo(4.988128, 6)
  expect(r.heat.shunt).toBeCloseTo(2.499986, 6)
  expect(r.heat.driver).toBeCloseTo(2.511886, 6)
  expect(Object.values(r.heat).reduce((a, b) => a + b)).toBeCloseTo(10, 12)
})
test("computes the load and loss from actual parts, independently of the design field", () => {
  const r = calculate(
    { ...example, loss: "", series: "٤" },
    "check",
    "ar"
  ).result!
  expect(r.input).toBe(8)
  expect(r.loss).toBeCloseTo(6.0206, 4)
  expect(r.heat).toEqual({ series: 5, shunt: 2.5, driver: 2.5 })
  const other = calculate({ ...example, series: "2" }, "check", "en").result!
  expect(other.input).toBe(6)
  expect(other.heat.driver).toBeCloseTo(10 / 3)
  expect(other.loss).toBeCloseTo(3.521825, 6)
})
test("rejects invalid active inputs, distinguishes blanks and accepts the limits", () => {
  expect(
    calculate({ ...example, load: "", power: "" }, "design", "en")
  ).toEqual({ errors: {} })
  expect(
    calculate(
      { ...example, load: "101", loss: "-1", power: "a" },
      "design",
      "en"
    ).errors
  ).toEqual({ load: "badLoad", loss: "badLoss", power: "badPower" })
  expect(
    calculate({ ...example, series: "0", shunt: "1,000" }, "check", "en").errors
  ).toEqual({ series: "badResistor", shunt: "badResistor" })
  expect(calculate({ ...example, power: "" }, "check", "en")).toEqual({
    errors: {},
  })
  expect(calculate({ ...example, loss: "" }, "design", "en")).toEqual({
    errors: {},
  })
  expect(calculate({ ...example, load: "" }, "check", "en")).toEqual({
    errors: {},
  })
  expect(calculate({ ...example, shunt: "" }, "check", "en")).toEqual({
    errors: {},
  })
  for (const data of [
    { load: "1", power: "0.01", loss: "60", series: "0.001", shunt: "10000" },
    {
      load: "100",
      power: "10000",
      loss: "0.1",
      series: "10000",
      shunt: "0.001",
    },
  ]) {
    for (const mode of ["design", "check"] as const)
      expect(calculate(data, mode, "en").result).toBeDefined()
  }
})
test("updates both modes, copies only active inputs and clears stale results", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} lang="en" />)
  const btn = (name: string) => screen.getByRole("button", { name })
  const change = (index: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[index]!, {
      target: { value },
    })
  expect(screen.getByText("3.991 Ω")).toBeTruthy()
  change(1, "0")
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.getByRole("alert").textContent).toBe(m.badLoss)
  expect(btn(m.copy)).toHaveProperty("disabled", true)
  expect(screen.getAllByText("—")).toHaveLength(6)
  fireEvent.click(btn(m.check))
  expect(screen.getByText("6.021 dB")).toBeTruthy()
  change(2, "2")
  fireEvent.click(btn(m.copy))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("3.522 dB"))
  expect(writeText).not.toHaveBeenCalledWith(expect.stringContaining("0 dB"))
  fireEvent.click(btn(m.design))
  expect(screen.getByRole("alert")).toBeTruthy()
  fireEvent.click(btn(m.reset))
  expect(screen.getByText("3.991 Ω")).toBeTruthy()
})

test("renders and copies midpoint power consistently and prompts only for empty fields", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client messages={m} lang="en" />)
  const [, loss, power] = screen.getAllByRole("textbox")
  fireEvent.change(loss!, { target: { value: "" } })
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.change(loss!, { target: { value: "20" } })
  fireEvent.change(power!, { target: { value: "1.265" } })
  expect(screen.getByText("1.139 W")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(expect.stringContaining("1.139 W"))
})
