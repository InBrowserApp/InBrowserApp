import { cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { calculate, example, type Inputs } from "./core/lighting"
import Tool from "./client"
import m from "./messages/en.json"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
const run = (patch: Partial<Inputs> = {}) =>
  calculate({ ...example, ...patch }, "en")
test("rounds up to whole fixtures before estimating actual average illuminance", () => {
  expect(run().result).toEqual({
    count: "7",
    countInput: "7",
    required: "10,000 lm",
    installed: "10,500 lm",
    useful: "6,300 lm",
    lux: "315 lx",
    fc: "29.264 fc",
  })
  expect(
    run({
      mode: "check",
      area: "50",
      count: "10",
      lumens: "10600",
      factor: "48",
    }).result?.lux
  ).toBe("1,017.6 lx")
})
test("preserves exact fixture boundaries when mixing area and illuminance units", () => {
  const values = {
    area: "100",
    areaUnit: "ft²",
    targetUnit: "fc",
    target: "30",
    factor: "100",
  } as const
  expect(run(values).result?.count).toBe("2")
  expect(run({ ...values, area: "9.290304", areaUnit: "m²" }).result).toEqual(
    run(values).result
  )
  expect(run({ ...values, target: "30.000000000000001" }).result?.count).toBe(
    "3"
  )
  expect(run({ target: "0.000001", factor: "100" }).result?.required).toBe(
    "0.00002 lm"
  )
})
test("accepts the full calculated count when checking extreme inputs", () => {
  const large = "9".repeat(20)
  const small = "." + "0".repeat(18) + "1"
  const values = {
    area: large,
    target: large,
    targetUnit: "fc",
    lumens: small,
    factor: small,
  } as const
  const count = run(values).result?.countInput
  expect(count).toBe(
    String((BigInt(large) ** 2n * 10n ** 48n + 9290303n) / 9290304n)
  )
  expect(run({ ...values, mode: "check", count }).result?.countInput).toBe(
    count
  )
})
test("validates only visible fields, including whole counts and usable shares", () => {
  expect(run({ count: "bad" })).toEqual(run())
  expect(
    run({ mode: "check", count: "1.5", area: "-3", lumens: "0", factor: "101" })
      .errors
  ).toEqual({
    area: "positive",
    lumens: "positive",
    count: "integer",
    factor: "percent",
  })
  expect(run({ area: "" })).toEqual({ errors: {}, result: undefined })
  expect(run({ lumens: "2e3" }).errors.lumens).toBe("positive")
  expect(
    calculate({ ...example, area: "２０", target: "๓๐๐", factor: "60,0" }, "de")
      .result?.lux
  ).toBe("315 lx")
})
test("carries the whole count into the illuminance check and copies the assumptions", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="en" messages={m} />)
  const change = (name: string, value: string) =>
    fireEvent.change(screen.getByLabelText(name), { target: { value } })
  const click = (name: string) =>
    fireEvent.click(screen.getByRole("button", { name }))
  change(m.areaUnit, "ft²")
  change(m.targetUnit, "fc")
  change(m.area, "100")
  change(m.target, "30")
  change(m.factor, "100")
  click(m.check)
  screen.getByDisplayValue("2")
  expect(screen.queryByLabelText(m.target)).toBeNull()
  change(m.count, "3")
  screen.getByText("45 fc")
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Area to light · 100 ft²")
  )
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("Average foot-candles · 45 fc")
  )
  click(m.size)
  click(m.check)
  screen.getByDisplayValue("3")
  click(m.size)
  change(m.target, "60")
  click(m.check)
  screen.getByDisplayValue("4")
  change(m.count, "0")
  expect(screen.getByRole("alert").textContent).toBe(m.integer)
  expect(screen.queryByRole("status")).toBeNull()
  click(m.clear)
  screen.getByText(m.empty)
  click(m.size)
  click(m.check)
  click(m.example)
  expect(screen.getByRole("status").textContent).toBe("315 lx")
})
test("isolates RTL clipboard values", () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Tool lang="ar" messages={m} />)
  fireEvent.click(screen.getByRole("button", { name: m.copy }))
  expect(writeText).toHaveBeenCalledWith(
    expect.stringContaining("\u206620 m²\u2069")
  )
})
