import { it, expect } from "vitest"
import { blank, calculate, defaults, example, display } from "./humidity"
it("keeps unrounded density through the room and target calculations", () => {
  const r = calculate(example, defaults, "en").result!
  expect(r.density).toBeCloseTo(8.62392865, 8)
  expect(r.mass).toBeCloseTo(431.1964325, 7)
  expect(r.change).toBeCloseTo(-172.478573, 6)
  expect(r.pressure).toBeCloseTo(11.6672031, 6)
  expect(r.saturation).toBeCloseTo(17.2478573, 7)
})
it("uses cubic feet, Fahrenheit and localized decimals", () => {
  const units = { air: "°F", volume: "ft³" }
  const r = calculate(
    { ...example, air: "６８", volume: "๕๐", humidity: "50,0" },
    units,
    "de"
  )
  expect(r.result?.mass).toBeCloseTo(12.21, 2)
  expect(r.converted.air).toBe(20)
  expect(display("air", { ...blank, air: 20 }, units, "de")).toBe("68")
  expect(
    display("volume", { ...blank, volume: 0.028316846592 }, units, "en")
  ).toBe("1")
})
it("supports dry or saturated air and optional fields", () => {
  const r = calculate(
    { ...blank, air: "−40", humidity: "0", target: "100" },
    defaults,
    "en"
  ).result!
  expect(r).toMatchObject({
    mass: null,
    density: 0,
    delta: r.saturation,
    change: null,
  })
  const hot = calculate(
    { ...blank, air: "140", humidity: "100" },
    { ...defaults, air: "°F" },
    "en"
  ).result!
  expect(hot.delta).toBeNull()
  expect(hot.density).toBeCloseTo(hot.saturation)
})
it("validates the readings before calculating", () => {
  expect(calculate(blank, defaults, "en").result).toBeUndefined()
  expect(
    calculate({ ...example, humidity: "" }, defaults, "en").result
  ).toBeUndefined()
  expect(
    calculate(
      { air: "-41", humidity: "101", volume: "0", target: "-1" },
      defaults,
      "en"
    ).errors
  ).toEqual({ air: true, humidity: true, volume: true, target: true })
  for (const air of ["?", "9".repeat(30), "2e1"])
    expect(calculate({ ...example, air }, defaults, "en").errors.air).toBe(true)
})
it("keeps out-of-range readings distinct from rounded endpoints", () => {
  const input = {
    ...example,
    air: "60.000000000001",
    humidity: "100.000000000000001",
    target: "49.9999999999999999",
  }
  const { errors, converted } = calculate(input, defaults, "en")
  expect(errors).toMatchObject({ air: true, humidity: true, target: true })
  expect(
    Number(
      display(
        "air",
        { ...input, air: converted.air! },
        { ...defaults, air: "°F" },
        "en"
      )
    )
  ).toBeGreaterThan(140)
})
