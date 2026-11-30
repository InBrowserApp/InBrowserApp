import { describe, expect, it } from "vitest"
import { dimensionsInMillimeters } from "./scale"

describe("common 3D model scale", () => {
  it("reports equivalent dimensions for an input in meters and a Z-up input in millimeters", () => {
    const stl = dimensionsInMillimeters(
      { x: 40, y: 32, z: 12 },
      true,
      "millimeter"
    )
    const glb = dimensionsInMillimeters(
      { x: 0.04, y: 0.012, z: 0.032 },
      false,
      "meter"
    )
    expect(glb).toEqual(stl)
    expect(stl).toEqual([40, 12, 32])
  })

  it("supports source units for files without a scale convention", () => {
    const size = { x: 1, y: 2, z: 3 }
    expect(dimensionsInMillimeters(size, false, "centimeter")).toEqual([
      10, 20, 30,
    ])
    expect(dimensionsInMillimeters(size, true, "inch")).toEqual([
      25.4,
      3 * 25.4,
      50.8,
    ])
  })
})
