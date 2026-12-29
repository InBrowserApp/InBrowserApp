import { expect, it } from "vitest"
import { calculate, fields } from "./fall"

it("reproduces the 15-frame drop at 30 fps from any of the three measurements", () => {
  const units = { height: "cm", time: "ms", speed: "km/h" }
  // At 0.5 s, v = 9.80665 × 0.5 m/s and the mean speed is v / 2.
  const measurements = { height: "122.583125", time: "500", speed: "17.65197" }
  for (const field of fields) {
    expect(
      calculate(field, measurements[field], units, "earth", "en").result
    ).toEqual(measurements)
  }
})
