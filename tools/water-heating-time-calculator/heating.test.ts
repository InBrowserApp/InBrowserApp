import { expect, test } from "vitest"
import { calculate, display, example, type Field } from "./core/heating"

function edit(k: Field, text: string, unit = example[k].unit) {
  return { ...example, [k]: { text, unit } }
}
test("efficiency changes the drawn energy and time but not heat", () => {
  const ideal = calculate(edit("efficiency", "100%"), "en").result!
  const real = calculate(edit("efficiency", "80"), "en").result!
  expect(ideal.seconds).toBeCloseTo(167.36, 8)
  expect(real.seconds).toBeCloseTo(209.2, 8)
  expect(real.heat).toBeCloseTo(334.72, 9)
  expect(real.electricity).toBeCloseTo(418400 / 3600000, 10)
})
test("converts temperatures, US liquid gallons and kilowatts", () => {
  const input = {
    ...edit("volume", "1", "US gal"),
    start: { text: "32", unit: "°F" },
    target: { text: "212", unit: "°F" },
    power: { text: "１，５", unit: "kW" },
  }
  const r = calculate(input, "de").result!
  expect(r.seconds).toBeCloseTo((3.785411784 * 418400) / 1350, 8)
  expect(display(input.start, "°C", "de")).toBe("0")
  expect(display(example.target, "°F", "en")).toBe("212")
  expect(display(example.power, "kW", "en")).toBe("2")
  expect(display(example.volume, "US gal", "en")).toBe("0.264172052")
  expect(display(input.volume, "US gal", "en")).toBe("1")
  for (const text of ["", "invalid"])
    expect(display({ text, unit: "W" }, "kW", "en")).toBe(text)
})
test("marks impossible entries and leaves blank values pending", () => {
  for (const k of Object.keys(example) as Field[]) {
    expect(calculate(edit(k, ""), "en").result).toBeUndefined()
    for (const value of ["-1", "1e5", "?", "1".repeat(21)])
      expect(calculate(edit(k, value), "en").errors[k]).toBeTruthy()
  }
  expect(calculate(edit("target", "20"), "en").errors.target).toBe("order")
  expect(calculate(edit("start", "101"), "en").errors.start).toBe(
    "temperatureError"
  )
  expect(calculate(edit("efficiency", "101"), "en").errors.efficiency).toBe(
    "percent"
  )
  expect(calculate(edit("power", "0"), "en").errors.power).toBe("positive")
})
test("equivalent temperatures cannot create a tiny positive heating time", () => {
  const input = { ...edit("start", "23"), target: { text: "73.4", unit: "°F" } }
  const equal = calculate(input, "en")
  expect(equal.errors.target).toBe("order")
  expect(equal.result).toBeUndefined()
  input.target.text = "73.5"
  expect(calculate(input, "en").result?.seconds).toBeGreaterThan(0)
})
