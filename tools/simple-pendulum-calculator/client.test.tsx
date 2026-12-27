import { afterEach, expect, test, vi } from "vitest"
import { cleanup, render, fireEvent, screen } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { calculate, format, type Known, type Unit } from "./core/pendulum"
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
function solve(
  known: Known = "length",
  value = "1",
  angle = "",
  unit: Unit = "m",
  gravity = "9.80665"
) {
  return calculate(known, { value, angle, gravity }, unit, "en")
}
test("one metre under standard gravity and the seconds pendulum", () => {
  const r = solve().result!
  expect(r.period).toBeCloseTo(2.006409292589, 11)
  expect(r.frequency).toBeCloseTo(1 / r.period, 12)
  expect(r.half).toBe(r.period / 2)
  expect(r.increase).toBe(0)
  expect(solve("period", "2").result?.length).toBeCloseTo(
    9.80665 / Math.PI ** 2,
    12
  )
  expect(solve("frequency", "0.5", "0", "ft").result?.length).toBeCloseTo(
    9.80665 / Math.PI ** 2 / 0.3048,
    12
  )
})
test("matches finite-amplitude elliptic integrals and their inverses", () => {
  const r = solve("length", "100", "60", "cm").result!
  expect(r.period).toBeCloseTo(2.153242351783843, 12)
  expect(r.increase).toBeCloseTo(7.31820071493645, 11)
  expect(
    solve("frequency", String(r.frequency), "60", "in").result?.length
  ).toBeCloseTo(1 / 0.0254, 11)
  expect(solve("length", "1", "90", "m", "1").result?.period).toBeCloseTo(
    7.41629870920549,
    12
  )
  expect(solve("length", "1", "0.000001").result?.increase).toBeGreaterThan(0)
})
test("validates missing, out of range and invalid numbers", () => {
  expect(solve("period", "").errors).toEqual({})
  expect(solve("frequency", "-1", "90.1", "m", "0").errors).toEqual({
    value: "positive",
    angle: "range",
    gravity: "positive",
  })
  expect(solve("length", "oops", "-1").result).toBeUndefined()
  expect(solve("length", "1", "0", "m", "").result).toBeUndefined()
  expect(solve("period", "4e-162", "", "mm").limit).toBe(true)
  expect(solve("length", "1", "1e-200").limit).toBe(true)
  expect(solve("period", "1e200").limit).toBe(true)
})
test("uses localized decimals without interpreting thousands separators", () => {
  expect(
    calculate(
      "length",
      { value: "０，５", angle: "０", gravity: "9,81" },
      "m",
      "fr"
    ).result?.length
  ).toBe(0.5)
  expect(solve("length", "1,000").errors.value).toBe("positive")
  expect(format(1.5e-8, "fr")).toBe("1,5e-8")
  expect(format(2e10, "en")).toBe("2e+10")
})
function change(label: string, value: string) {
  fireEvent.change(screen.getByLabelText(label), { target: { value } })
}
test("switches known values, changes output units and resets", () => {
  render(<Client lang="en" messages={m} />)
  change(m.angle, "60")
  screen.getByText("2.15324235 s")
  change(m.known, "period")
  expect(screen.getByLabelText(m.period)).toHaveProperty("value", "2.15324235")
  change(m.angle, "")
  change(m.period, "2")
  change(m.unit, "cm")
  screen.getByText(format((100 * 9.80665) / Math.PI ** 2, "en"))
  fireEvent.click(screen.getByText(m.reset))
  expect(document.activeElement).toBe(screen.getByLabelText(m.length))
  screen.getByText("1 m")
})
test("clears stale results and recovers after blank or invalid input", () => {
  render(<Client lang="en" messages={m} />)
  change(m.angle, "99")
  screen.getByText(m.range)
  expect(screen.getByText(m.copy).closest("button")?.disabled).toBe(true)
  change(m.known, "frequency")
  change(m.angle, "0")
  screen.getByText(m.empty)
  change(m.frequency, "1e-210")
  screen.getByText(m.limit)
  change(m.frequency, "0.5")
  screen.getByText("2 s")
})
test("isolates measurements on the RTL clipboard", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  render(<Client lang="he" messages={m} />)
  fireEvent.click(screen.getByText(m.copy))
  await screen.findByText(m.copied)
  expect(writeText.mock.calls[0]![0]).toContain("\u20669.80665 m/s²\u2069")
})

test("preserves measurements across switches and localizes percentages", () => {
  render(<Client lang="tr" messages={m} />)
  change(m.angle, "60")
  screen.getByText("%7,31820071")
  change(m.known, "period")
  change(m.known, "frequency")
  change(m.known, "length")
  expect(screen.getByLabelText(m.length)).toHaveProperty("value", "1")
  screen.getByText("1 m")
})
