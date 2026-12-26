import { expect, test } from "vitest"
import { convert, units, type Unit } from "./core/level"

function result(unit: Unit, value: string, lang = "en") {
  const levels = convert(unit, value, lang)
  if (typeof levels !== "object") throw Error("invalid")
  return levels
}
test("converts nominal line levels using the 775 millivolt reference", () => {
  expect(result("dBu", "0").rms).toBe(0.775)
  expect(result("dBu", "+4").rms).toBeCloseTo(1.228292224, 8)
  expect(result("dBV", "−10").rms).toBeCloseTo(0.316227766, 8)
  expect(result("dBV", "0").dBu).toBeCloseTo(2.21396595, 7)
})
test("converts localized voltages and sine wave peaks", () => {
  expect(result("rms", "０，７７５", "de").dBu).toBe(0)
  expect(result("pp", "2").rms).toBeCloseTo(0.707106781, 8)
  expect(result("peak", "1").pp).toBeCloseTo(2)
  const values = result("rms", "1.23")
  for (const key of units)
    expect(result(key, String(values[key])).rms).toBeCloseTo(1.23, 12)
})
test("allows negative decibels but requires a finite positive voltage", () => {
  expect(convert("rms", " ", "en")).toBeUndefined()
  for (const s of ["0", "-1", "1e308", "1e-999", "abc"])
    expect(convert("rms", s, "en")).toBe("voltageError")
  for (const s of ["-9999", "9999", "?"])
    expect(convert("dBV", s, "en")).toBe("levelError")
  expect(result("dBV", "-300").rms).toBeCloseTo(1e-15, 20)
})
