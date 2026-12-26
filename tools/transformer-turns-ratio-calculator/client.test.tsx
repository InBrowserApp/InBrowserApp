import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate } from "./core/ratio"
import Client from "./client"
import m from "./messages/en.json"
const example = { vp: "24", vs: "6", np: "200", ns: "50" }
afterEach(cleanup)
test("computes in both directions with primary first", () => {
  const voltage = calculate(example, "voltage", "en").result!
  expect(voltage.direction).toBe("down")
  expect(voltage.factor.toString()).toBe("4")
  expect(voltage.output?.toString()).toBe("50")
  expect(voltage.whole).toBeUndefined()
  const turns = calculate({ ...example, ns: "800" }, "turns", "en").result!
  expect(turns.direction).toBe("up")
  expect(turns.factor.toString()).toBe("4")
  expect(turns.output?.toString()).toBe("96")
  expect(
    calculate({ ...example, vs: "24" }, "voltage", "en").result?.direction
  ).toBe("equal")
})
test("rounds half up to a positive number of turns without early ratio rounding", () => {
  for (const [vs, n, v] of [
    ["5", "42", "5.04"],
    ["0.01", "1", "0.12"],
    ["0.3", "3", "0.36"],
    ["0.29999999999999999999", "2", "0.24"],
  ]) {
    const r = calculate({ ...example, vs: vs! }, "voltage", "en").result!
    expect(r.whole?.toString()).toBe(n)
    expect(r.rounded?.toString()).toBe(v)
  }
})
test("validates inputs and accepts localized voltages", () => {
  for (const [lang, vs] of [
    ["de", "1,5"],
    ["ar", "١٫٥"],
    ["ar", "١.٥"],
    ["th", "๑.๕"],
    ["ja", "１．５"],
  ] as const)
    expect(
      calculate({ ...example, vs }, "voltage", lang).result?.factor.toString()
    ).toBe("16")
  for (const vp of ["1e9", "0", "-5", "abc"])
    expect(calculate({ ...example, vp }, "voltage", "en").invalid.vp).toBe(true)
  expect(calculate({ ...example, np: "1.5" }, "turns", "en").invalid.np).toBe(
    true
  )
  expect(
    calculate({ ...example, ns: "" }, "turns", "en").result
  ).toBeUndefined()
})
test("preserves edits across modes and restores the example", () => {
  render(<Client messages={m} lang="en" />)
  const change = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  expect(screen.getByText("4 : 1")).toBeTruthy()
  change(1, "5")
  expect(screen.getByText("5.04 V")).toBeTruthy()
  change(2, "")
  expect(screen.getByText(m.hintVoltage)).toBeTruthy()
  change(2, "3.5")
  expect(screen.getByText(m.turnsError)).toBeTruthy()
  change(2, "200")
  fireEvent.click(screen.getByText(m.turns))
  expect(screen.getByText("6 V")).toBeTruthy()
  change(1, "800")
  expect(screen.getByText("1 : 4")).toBeTruthy()
  change(2, "")
  expect(screen.getByText(m.hintTurns)).toBeTruthy()
  change(2, "24")
  fireEvent.click(screen.getByText(m.voltage))
  expect(screen.getByDisplayValue("5")).toBeTruthy()
  change(0, "5.00000001")
  expect(screen.getByText("5.00000001 : 5")).toBeTruthy()
  change(0, "0")
  expect(screen.getByText(m.voltageError)).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.missingVoltage)).toBeTruthy()
  fireEvent.click(screen.getByText(m.turns))
  expect(screen.getByText(m.missingTurns)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("4 : 1")).toBeTruthy()
})
test("does not display a misleading half turn or zero for fractional turns", () => {
  render(<Client messages={m} lang="en" />)
  const change = (i: number, value: string) =>
    fireEvent.change(screen.getAllByRole("textbox")[i]!, { target: { value } })
  change(0, "230")
  change(1, "120.333")
  change(2, "2027")
  expect(screen.getByText("1060.49996")).toBeTruthy()
  expect(screen.getByText("1060")).toBeTruthy()
  change(1, "115")
  expect(screen.getByText("1013.5")).toBeTruthy()
  expect(screen.getByText("1014")).toBeTruthy()
  change(1, "0.00000001")
  expect(screen.getByText("< 0.000001")).toBeTruthy()
})
