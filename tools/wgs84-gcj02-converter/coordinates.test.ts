import { expect, it } from "vitest"
import { decimal, transformCoordinates } from "./coordinates"

it("offsets Beijing in the expected latitude and longitude directions and reverses it", () => {
  const original: [number, number] = [39.90923, 116.397428]
  const result = transformCoordinates(original, "WGS84")!
  expect(result[0]).toBeCloseTo(39.910634, 5)
  expect(result[1]).toBeCloseTo(116.403672, 5)
  const roundTrip = transformCoordinates(result, "GCJ-02")!
  expect(Math.abs(roundTrip[0] - original[0])).toBeLessThan(1e-6)
  expect(Math.abs(roundTrip[1] - original[1])).toBeLessThan(1e-6)
})

it("distinguishes mainland coverage from nearby countries and Hong Kong", () => {
  expect(transformCoordinates([20.0307, 110.3369], "WGS84")).toBeDefined()
  for (const point of [
    [47.9186, 106.9175],
    [21.0278, 105.8342],
    [22.2819, 114.1589],
    [48.857, 2.352],
  ] as const) {
    expect(transformCoordinates([...point], "WGS84")).toBeUndefined()
    expect(transformCoordinates([...point], "GCJ-02")).toBeUndefined()
  }
})

it("accepts locale-aware decimals and pasted portable coordinates with axis bounds", () => {
  expect(decimal("39,909230", "de", 90)).toBe(39.90923)
  expect(decimal("١١٦٫٣٩٧٤٢٨", "ar", 180)).toBe(116.397428)
  expect(decimal("116.397428", "de", 180)).toBe(116.397428)
  expect(decimal("116.397428", "en", 90)).toBeUndefined()
  expect(decimal("Infinity", "en", 90)).toBeUndefined()
  expect(decimal("0.116", "de", 180)).toBe(0.116)
  expect(decimal("0,116", "en", 180)).toBeUndefined()
  expect(decimal("0.116,5", "de", 180)).toBeUndefined()
})
