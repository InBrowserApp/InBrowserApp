import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Inputs } from "./core/solar"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (patch: Partial<Inputs> = {}) =>
  calculate({ ...example("en"), ...patch }, "en")
test("sizes from average monthly consumption and reports actual whole-panel production", () => {
  expect(run().result).toEqual({
    panels: "14",
    required: "5.479 kW",
    installed: "5.6 kW",
    daily: "20.16 kWh",
    monthly: "613.2 kWh",
    annual: "7,358.4 kWh",
    coverage: "102.2%",
  })
  expect(run({ period: "year", usage: "7200" })).toEqual(run())
})
test("rounds only the final count up, including near an exact target", () => {
  const input = { period: "day", usage: "14.4" } as const
  expect(run(input).result?.panels).toBe("10")
  expect(run({ ...input, usage: "14.4000000000001" }).result?.panels).toBe("11")
  expect(run({ ...input, target: "50" }).result?.coverage).toBe("50%")
  expect(run({ ...input, loss: "0" }).result?.panels).toBe("8")
  expect(run({ usage: "0.00001" }).result?.required).toBe("0.0000000913 kW")
})
test("rejects invalid values and keeps missing values distinct from zero", () => {
  expect(
    run({ usage: "0", target: "101", watts: "-1", sun: "24.01", loss: "100" })
      .errors
  ).toEqual({
    usage: "positive",
    target: "percent",
    watts: "positive",
    sun: "hours",
    loss: "lossRange",
  })
  expect(run({ target: "0", loss: "-1", sun: "0" }).errors).toEqual({
    target: "percent",
    loss: "lossRange",
    sun: "hours",
  })
  expect(run({ loss: "" })).toEqual({ errors: {}, result: undefined })
  expect(run({ usage: "1e5" }).errors.usage).toBe("positive")
  expect(calculate(example("de"), "de").result?.installed).toBe("5,6 kW")
})
test("updates live and copies assumptions alongside results, clears and restores the example", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "day" } })
  change(m.usage, "\u202e14.4")
  change(m.target, "50")
  expect(screen.getByRole("status").textContent).toBe("5")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Daily average")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Annual use covered · 50%")
  )
  change(m.loss, "100")
  expect(screen.queryByRole("status")).toBeNull()
  expect(screen.getByRole("alert").textContent).toBe(m.lossRange)
  expect(screen.queryByText(m.empty)).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe("14")
})
test("isolates copied assumptions in RTL languages", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u2068600 kWh\u2069")
  )
})

test.each([
  ["th", "๔.๕"],
  ["ja", "４．５"],
])("accepts local digits for %s", (lang, sun) => {
  expect(calculate({ ...example(lang), sun }, lang).result).toEqual(
    calculate(example(lang), lang).result
  )
})
