import { afterEach, test, expect } from "vitest"
import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { calculate, blank } from "./core/salt"
import messages from "./messages/en.json"
import Client from "./client"
afterEach(cleanup)

test("distinguishes gallons and supports starting from zero", () => {
  const input = { volume: "10000", current: "0", target: "1000" }
  expect(calculate(input, "us", "ppm", "en").result!.kg.toFixed()).toBe(
    "37.85411784"
  )
  expect(calculate(input, "imperial", "ppm", "en").result!.kg.toFixed()).toBe(
    "45.4609"
  )
})
test("handles localized decimals without subtracting rounded measurements", () => {
  for (const [lang, current, target] of [
    ["de", "2,8", "3,5"],
    ["ja", "２．８", "３．５"],
    ["ar", "٢٫٨", "٣٫٥"],
    ["ar", "٢.٨", "٣.٥"],
    ["th", "๒.๘", "๓.๕"],
  ] as const) {
    const r = calculate(
      { volume: "50", current, target },
      "m³",
      "g/L",
      lang
    ).result!
    expect(r.kg.toFixed()).toBe("35")
    expect(r.lb.toFixed(3)).toBe("77.162")
  }
})
test("distinguishes blank, invalid and mismatched units", () => {
  expect(calculate(blank, "L", "ppm", "en").errors).toEqual({})
  for (const volume of ["0", "1e4", "-20", "1".repeat(33)]) {
    const r = calculate(
      { volume, current: "-1", target: "3200" },
      "L",
      "g/L",
      "en"
    )
    expect(r.result).toBeUndefined()
    expect(r.errors).toEqual({
      volume: "positive",
      current: "invalid",
      target: "range",
    })
  }
})
function setup() {
  render(<Client lang="en" messages={messages} />)
  fireEvent.click(screen.getByText(messages.example))
  const [volume, current, target] = screen.getAllByRole("textbox")
  const [unit, scale] = screen.getAllByRole("combobox")
  return {
    volume: volume!,
    current: current!,
    target: target!,
    unit: unit!,
    scale: scale!,
  }
}
function set(field: HTMLElement, value: string) {
  fireEvent.change(field, { target: { value } })
}
test("converts both readings and volume, clears and restores the example", () => {
  const { unit, scale, volume, current, target } = setup()
  expect(screen.getByText("35 kg")).toBeTruthy()
  set(unit, "imperial")
  expect(volume).toHaveProperty("value", "10998.462")
  set(unit, "m³")
  expect(volume).toHaveProperty("value", "50")
  set(unit, "L")
  expect(volume).toHaveProperty("value", "50000")
  set(scale, "g/L")
  expect(current).toHaveProperty("value", "2.5")
  expect(target).toHaveProperty("value", "3.2")
  expect(screen.getByText("35 kg")).toBeTruthy()
  set(scale, "ppm")
  expect(screen.getByText("700 ppm")).toBeTruthy()
  fireEvent.click(screen.getByText(messages.clear))
  expect(screen.getByText(messages.empty)).toBeTruthy()
  expect(document.activeElement).toBe(volume)
  set(unit, "us")
  expect(volume).toHaveProperty("value", "")
})
test("stops showing a dose for high, matching and invalid readings", () => {
  const { volume, current, target, scale } = setup()
  set(current, "3200")
  expect(screen.getByText(messages.equal)).toBeTruthy()
  set(current, "3500")
  expect(screen.getByText(messages.high)).toBeTruthy()
  expect(screen.getByText("0 kg")).toBeTruthy()
  set(target, "oops")
  expect(screen.getByRole("alert").textContent).toBe(messages.invalid)
  expect(screen.queryByText("0 kg")).toBeNull()
  set(scale, "g/L")
  set(target, "3200")
  expect(screen.getByRole("alert").textContent).toContain("350 g/L")
  set(target, "3.5001")
  set(volume, "0.01")
  expect(screen.getByText("< 0.001 kg")).toBeTruthy()
  expect(screen.getByText("< 0.001 g/L")).toBeTruthy()
})
test("keeps original readings across unit changes and edits to just one value", () => {
  const { current, target, scale } = setup()
  const precise = "3200.0000000000000000001"
  set(current, precise)
  set(scale, "g/L")
  expect(screen.getByText(messages.high)).toBeTruthy()
  expect(current).toHaveProperty("value", "3.2000000000000000000001")
  set(target, "3.3")
  set(scale, "ppm")
  expect(target).toHaveProperty("value", "3300")
  expect(current).toHaveProperty("value", precise)
  expect(screen.getByText("5 kg")).toBeTruthy()
})
