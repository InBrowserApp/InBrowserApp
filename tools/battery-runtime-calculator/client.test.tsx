import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type InputValues } from "./core/runtime"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (patch: Partial<InputValues> = {}) =>
  calculate({ ...example, ...patch }, "en")
test("estimates usable and ideal runtime without assuming a voltage", () => {
  expect(run().result).toEqual({
    runtime: "7 hr 30 min",
    ideal: "8 hr 20 min",
    hours: "7.5",
    available: "450 Wh",
  })
  expect(
    run({
      capacityUnit: "kWh",
      capacity: "0.5",
      loadUnit: "kW",
      load: "0.06",
      voltage: "bad",
    })
  ).toEqual(run())
  expect(
    run({
      capacity: "2500",
      capacityUnit: "mAh",
      load: "100",
      loadUnit: "mA",
      share: "100",
    }).result
  ).toMatchObject({ runtime: "1 day 1 hr", hours: "25", available: "2.5 Ah" })
})
test("converts Ah to Wh and Wh to Ah at nominal battery voltage", () => {
  const data = { load: "120", capacity: "100", voltage: "12", share: "80" }
  expect(run({ ...data, capacityUnit: "Ah" }).result).toMatchObject({
    hours: "8",
    available: "960 Wh",
  })
  expect(
    run({ ...data, capacity: "1200", load: "10", loadUnit: "A" }).result
  ).toMatchObject({ hours: "8", available: "80 Ah" })
  expect(
    run({
      capacity: "10000",
      capacityUnit: "mAh",
      load: "7400",
      loadUnit: "mW",
      share: "100",
      voltage: "3.7",
    }).result?.hours
  ).toBe("5")
  expect(
    run({
      capacity: "1",
      capacityUnit: "mAh",
      load: "5",
      loadUnit: "µA",
      share: "100",
    }).result?.hours
  ).toBe("200")
})
test("rounds once across boundaries and keeps subsecond results positive", () => {
  expect(
    run({ capacity: "15", load: "7200", share: "100" }).result?.runtime
  ).toBe("8 sec")
  const values = { load: "3600", share: "100" }
  expect(run({ ...values, capacity: "59.5" }).result?.runtime).toBe("1 min")
  expect(run({ ...values, capacity: "0.4" }).result).toMatchObject({
    runtime: "< 1 sec",
    hours: "0.000111",
  })
  expect(run({ ...values, capacity: "61" }).result?.runtime).toBe("1 min 1 sec")
})
test("rejects invalid input including invalid necessary voltage", () => {
  for (const patch of [
    { load: "0" },
    { load: "" },
    { capacity: "-1" },
    { load: "1e3" },
    { load: "bad" },
    { share: "0" },
    { share: "100.01" },
  ])
    expect(run(patch).result).toBeUndefined()
  expect(run({ capacityUnit: "Ah", voltage: "0" }).errors.voltage).toBe(
    "positive"
  )
  expect(calculate({ ...example, load: "7,5" }, "fr").result?.hours).toBe("60")
})
test("changes units, copies the calculation, clears and restores the example", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change(m.capacityUnit, "Ah")
  expect(screen.queryByRole("status")).toBeNull()
  change(m.voltage, "12")
  change(m.capacity, "\u202e100")
  change(m.load, "120")
  change(m.share, "80")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Available to the load · 960 Wh")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Nominal battery voltage · 12 V")
  )
  change(m.loadUnit, "A")
  expect(screen.queryByLabelText(m.voltage)).toBeNull()
  expect(screen.getByText(m.currentHint)).toBeTruthy()
  change(m.share, "100")
  expect(screen.queryByText(m.ideal)).toBeNull()
  change(m.load, "-1")
  expect(screen.getByRole("alert").textContent).toBe(m.positive)
  expect(screen.queryByText(m.empty)).toBeNull()
  click(m.clear)
  change(m.capacityUnit, "Wh")
  change(m.voltage, "1")
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  change(m.capacity, "  ")
  click(m.example)
  expect(screen.getByText("7 hr 30 min")).toBeTruthy()
})
test("isolates copied values in RTL languages", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2068500 Wh\u2069")
  )
})
