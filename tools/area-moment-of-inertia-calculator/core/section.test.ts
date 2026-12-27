import { describe, expect, it } from "vitest"
import { calculate, convert, example, properties } from "./section"

const d = { width: 50, height: 100, diameter: 60, wall: 3, web: 5, flange: 8 }
describe("centroidal section properties", () => {
  it("exchanges axes when a rectangle turns 90 degrees", () => {
    const a = properties("rectangle", d)
    const b = properties("rectangle", { ...d, width: 100, height: 50 })
    expect(a.area).toBe(5000)
    expect(a.ix).toBeCloseTo((50 * 100 ** 3) / 12)
    expect(a.iy).toBeCloseTo((100 * 50 ** 3) / 12)
    expect(a.sx).toBe(b.sy)
    expect(a.sy).toBe(b.sx)
  })
  it("matches the outer rectangle minus its opening", () => {
    const box = properties("box", d)
    expect(box.area).toBe(5000 - 44 * 94)
    expect(box.ix).toBeCloseTo((50 * 100 ** 3 - 44 * 94 ** 3) / 12)
    expect(box.iy).toBeCloseTo((100 * 50 ** 3 - 94 * 44 ** 3) / 12)
  })
  it("accounts for the web between both flanges", () => {
    const beam = properties("beam", d)
    expect(beam.area).toBe(1220)
    expect(beam.ix).toBeCloseTo((50 * 100 ** 3 - 45 * 84 ** 3) / 12)
    expect(beam.iy).toBeCloseTo((16 * 50 ** 3 + 84 * 5 ** 3) / 12)
  })
  it("uses the diametral moment for solid and hollow circles", () => {
    for (const shape of ["circle", "pipe"] as const) {
      const result = properties(shape, d)
      const inner = shape === "circle" ? 0 : 54
      expect(result.ix).toBeCloseTo((Math.PI * (60 ** 4 - inner ** 4)) / 64)
      expect(result.ix).toBe(result.iy)
    }
  })
  it("rejects closed voids and impossible I-sections", () => {
    for (const shape of ["box", "pipe"] as const)
      expect(properties(shape, { ...d, wall: 30 }).error).toBe("thin")
    expect(properties("beam", { ...d, web: 50 }).error).toBe("webError")
    expect(properties("beam", { ...d, flange: 50 }).error).toBe("flangeError")
  })
  it("converts localized dimensions and ignores unused inputs", () => {
    const input = { ...example("mm", "de"), width: "25,4", wall: "" }
    const converted = convert(input, "mm", "in", "de")
    expect(converted.width).toBe("1")
    expect(calculate("rectangle", converted, "de")).toHaveProperty("ix")
    expect(calculate("box", converted, "de")).toEqual({ error: "empty" })
    expect(calculate("rectangle", { ...input, width: "0" }, "de")).toEqual({
      field: "width",
      error: "positive",
    })
  })
})

it("normalizes full-width input and rejects overflow in fourth powers", () => {
  const sample = example("mm", "ja")
  expect(
    calculate("circle", { ...sample, diameter: "６０．０" }, "ja")
  ).toHaveProperty("b", 60)
  expect(calculate("circle", { ...sample, diameter: "1e90" }, "ja")).toEqual({
    error: "range",
  })
})

it("keeps exact contact invalid when converting to inches", () => {
  const input = {
    ...example("mm", "de"),
    wall: "25",
    diameter: "50",
    flange: "50",
  }
  const inches = convert(input, "mm", "in", "de")
  expect(calculate("box", inches, "de").error).toBe("thin")
  expect(calculate("pipe", inches, "de").error).toBe("thin")
  expect(calculate("beam", inches, "de").error).toBe("flangeError")
})
