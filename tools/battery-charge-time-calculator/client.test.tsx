import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type InputValues } from "./core/model"
import Client from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (patch: Partial<InputValues> = {}) =>
  calculate({ ...example, ...patch }, "en")
const level = { mode: "levelMode" } as const
test("solves either direction and caps charge at the remaining capacity", () => {
  expect(run().result).toEqual({ answer: "6 hr", added: "60 Ah", full: "8 hr" })
  expect(run(level).result).toEqual({
    answer: "35%",
    added: "15 Ah",
    full: "8 hr",
  })
  expect(run({ ...level, minutes: "500" }).result).toEqual({
    answer: "100%",
    added: "80 Ah",
    full: "8 hr",
  })
  expect(run({ target: "20" }).result?.answer).toBe("0 min")
  expect(run({ ...level, start: "100" }).result).toEqual({
    answer: "100%",
    added: "0 Ah",
    full: "0 min",
  })
})
test("matches charge or energy and uses nominal voltage only across domains", () => {
  const usb = {
    capacity: "5000",
    capacityUnit: "mAh",
    voltage: "3.6",
    rateUnit: "W",
    efficiency: "90",
  } as const
  expect(run(usb).result).toEqual({
    answer: "1 hr 12 min",
    added: "3,000 mAh",
    full: "1 hr 36 min",
  })
  expect(run({ ...usb, ...level, minutes: "72" }).result?.answer).toBe("80%")
  expect(
    run({
      capacityUnit: "Wh",
      capacity: "1200",
      rateUnit: "mA",
      rate: "10000",
      voltage: "12",
    }).result?.answer
  ).toBe("6 hr")
  expect(
    run({ capacityUnit: "Wh", rateUnit: "W", voltage: "bad" }).result?.answer
  ).toBe("6 hr")
  expect(calculate({ ...example, rate: "2,5" }, "fr").result?.answer).toContain(
    "24"
  )
})
test("preserves a half-milliamp-hour tie even when the charge percentage repeats", () => {
  expect(
    run({ ...level, capacity: "3", rate: "0.33", minutes: "1" }).result
  ).toMatchObject({ added: "0.006 Ah", answer: "20.18%" })
})
test("rounds seconds only once, preserves small values and avoids premature 100%", () => {
  const tiny = { capacity: "0.0001", start: "0", target: "100" }
  expect(run(tiny).result?.answer).toBe("< 1 sec")
  expect(run({ ...tiny, capacity: "1", rate: "7200" }).result?.answer).toBe(
    "1 sec"
  )
  expect(run({ ...tiny, capacity: "3661", rate: "3600" }).result?.answer).toBe(
    "1 hr 1 min 1 sec"
  )
  expect(run({ ...level, start: "0", minutes: "0.001" }).result?.answer).toBe(
    "< 0.01%"
  )
  expect(run({ ...level, minutes: "479.99" }).result?.answer).toBe("< 100%")
})
test("validates active inputs and ignores hidden fields", () => {
  for (const patch of [
    { capacity: "" },
    { capacity: "1e2" },
    { capacity: "bad" },
    { capacity: "12345678901234567" },
    { start: "bad" },
    { start: "-1" },
    { start: "101" },
    { target: "10" },
    { efficiency: "bad" },
    { efficiency: "0" },
    { efficiency: "101" },
    { rate: "0" },
    { ...level, minutes: "-1" },
  ])
    expect(run(patch).result).toBeUndefined()
  expect(run({ ...level, target: "bad", voltage: "bad" }).result).toBeDefined()
})
const change = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
test("keeps mode values, clears errors and copies only visible assumptions", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="en" messages={m} />)
  click(m.levelMode)
  change(m.minutes, "60")
  expect(screen.getByText("30%")).toBeTruthy()
  click(m.timeMode)
  change(m.target, "5")
  expect(screen.getByRole("alert").textContent).toBe(m.order)
  expect(screen.queryByText(m.empty)).toBeNull()
  click(m.levelMode)
  expect(screen.getByText("30%")).toBeTruthy()
  change(m.rateUnit, "W")
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.voltage, "\u202e12")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Nominal battery voltage · 12 V")
  )
  expect(writeText).not.toHaveBeenCalledWith(expect.stringContaining(m.target))
  change(m.capacityUnit, "Wh")
  expect(screen.queryByLabelText(m.voltage)).toBeNull()
  click(m.clear)
  expect(document.activeElement).toBe(screen.getByLabelText(m.capacity))
  click(m.example)
  expect(screen.getByText("6 hr")).toBeTruthy()
})
test("isolates copied RTL values", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="ar" messages={m} />)
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2068100 Ah\u2069")
  )
})
