import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test } from "vitest"
import { calculate, measurements } from "./core/fabric"
import Client from "./client"
import m from "./messages/en.json"
afterEach(cleanup)
test("rounds the number of widths and each straight repeat independently", () => {
  const v = measurements(true)
  const plain = calculate(v, "cm", "en").result!
  expect(plain.flat.toString()).toBe("400")
  expect(plain.pieces.toString()).toBe("3")
  expect(plain.cut.toString()).toBe("250")
  expect(plain.m.toString()).toBe("7.5")
  expect(plain.yd.toString()).toBe("8.21")
  v.repeat.text = "32"
  const matched = calculate(v, "cm", "en").result!
  expect(matched.cut.toString()).toBe("256")
  expect(matched.m.toString()).toBe("7.68")
  v.width.text = "100"
  v.repeat.text = "0.1"
  expect(calculate(v, "cm", "en").result?.m.toString()).toBe("10")
  v.track.text = "200.000000001"
  expect(calculate(v, "cm", "en").result?.pieces.toString()).toBe("5")
})
test("uses original measurements for mixed units, even at exact whole yards", () => {
  const v = measurements(true)
  v.track = { text: "54", unit: "in" }
  v.width.text = "137.16"
  v.drop = { text: "72", unit: "in" }
  v.allowance.text = ""
  v.repeat.text = "0"
  const r = calculate(v, "in", "en")
  expect(r.result?.yd.toString()).toBe("4")
  expect(r.result?.pieces.toString()).toBe("2")
  expect(r.display.width).toBe("54")
  expect(calculate(v, "cm", "en").display.track).toBe("137.16")
})
test("checks required and optional fields and localized inputs", () => {
  for (const [lang, text] of [
    ["de", "1,5"],
    ["ar", "١.٥"],
    ["ja", "１．５"],
    ["th", "๑.๕"],
  ] as const) {
    const v = measurements(true)
    v.fullness.text = text
    expect(calculate(v, "cm", lang).result?.flat.toString()).toBe("300")
  }
  const v = measurements(true)
  v.track.text = "0"
  v.drop.text = "1e3"
  v.width.text = "oops"
  v.fullness.text = ".5"
  v.allowance.text = "-2"
  v.repeat.text = "-1"
  expect(calculate(v, "cm", "en").errors).toEqual({
    track: "positive",
    drop: "positive",
    width: "positive",
    fullness: "minimum",
    allowance: "negative",
    repeat: "negative",
  })
})
test("recalculates while typing and restores measurements after changing units", () => {
  render(<Client lang="en" messages={m} />)
  const change = (el: HTMLElement, value: string) =>
    fireEvent.change(el, { target: { value } })
  const input = screen.getAllByRole("textbox")
  expect(screen.getByText("7.5 m")).toBeTruthy()
  change(input[5]!, "32")
  expect(screen.getByText("7.68 m")).toBeTruthy()
  change(input[3]!, "0")
  expect(screen.getByText(m.minimum)).toBeTruthy()
  change(input[3]!, "2")
  const unit = screen.getByRole("combobox")
  change(unit, "in")
  expect(screen.getByText("8.4 yd")).toBeTruthy()
  change(unit, "cm")
  expect(screen.getByDisplayValue("200")).toBeTruthy()
  fireEvent.click(screen.getByText(m.clear))
  expect(screen.getByText(m.missing)).toBeTruthy()
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("7.5 m")).toBeTruthy()
})
test("shows optional zero defaults and preserves tiny measurements across unit changes", () => {
  const v = measurements(true)
  v.allowance.text = ""
  expect(calculate(v, "cm", "en").result?.m.toString()).toBe("6.6")
  v.width.text = "0.00001"
  expect(calculate(v, "in", "en").display.width).toBe("0.00000394")
  expect(calculate(v, "cm", "en").display.width).toBe("0.00001")
  render(<Client messages={m} lang="en" />)
  expect(screen.getAllByPlaceholderText("0")).toHaveLength(2)
})
