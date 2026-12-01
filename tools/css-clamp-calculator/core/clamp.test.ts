import { describe, expect, it } from "vitest"

import { calculate, defaultSettings, previewAt } from "./clamp"

import type { Settings } from "./clamp"

function calculateFor(settings: Partial<Settings> = {}) {
  const result = calculate({ ...defaultSettings, ...settings })
  if ("error" in result) throw new Error(result.error)
  return result
}

describe("CSS clamp() calculation", () => {
  it("generates rem limits and a fluid middle with the selected root size", () => {
    const result = calculateFor()
    expect(result.css).toBe("clamp(1rem, 0.6666667rem + 1.666667vw, 2rem)")
    expect(calculateFor({ rootSize: "20" }).css).toBe(
      "clamp(0.8rem, 0.5333333rem + 1.666667vw, 1.6rem)"
    )
    expect(previewAt(result, 768).size).toBeCloseTo(23.46667, 4)
  })

  it("places the smaller bound first for a decreasing expression", () => {
    const result = calculateFor({
      unit: "px",
      startWidth: "480",
      endWidth: "960",
      startSize: "24",
      endSize: "12",
    })
    expect(result.css).toBe("clamp(12px, 36px - 2.5vw, 24px)")
    expect(previewAt(result, 420)).toEqual({ width: 480, size: 24 })
    expect(previewAt(result, 720)).toEqual({ width: 720, size: 18 })
    expect(previewAt(result, 1000)).toEqual({ width: 960, size: 12 })
  })

  it("uses a single term when the linear expression has no slope or intercept", () => {
    expect(calculateFor({ startSize: "24", endSize: "24" }).css).toBe(
      "clamp(1.5rem, 1.5rem, 1.5rem)"
    )
    expect(
      calculateFor({ unit: "px", rootSize: "", endWidth: "640" }).css
    ).toBe("clamp(16px, 5vw, 32px)")
  })

  it("generates positive sizes with a negative intercept where needed", () => {
    const result = calculateFor({
      unit: "px",
      startWidth: "400",
      endWidth: "800",
      startSize: "0",
      endSize: "40",
    })
    expect(result.css).toBe("clamp(0px, -40px + 10vw, 40px)")
    expect(previewAt(result, 400).size).toBe(0)
    expect(previewAt(result, 600).size).toBe(20)
  })

  it("retains precision when rounding would shift a tight interval", () => {
    const result = calculateFor({
      unit: "px",
      startWidth: "1000.0011",
      endWidth: "1000.0021",
    })
    const [fixed = 0, vw = 0] =
      result.css
        .split(", ")[1]
        ?.split(" + ")
        .map((term) => Number.parseFloat(term)) ?? []
    const width = 1000.0016
    const size = previewAt(result, width).size
    expect(size).toBeCloseTo(24, 5)
    expect(fixed + (vw * width) / 100).toBeCloseTo(size, 3)
  })

  it("preserves a small endpoint after interpolation from a much larger size", () => {
    const result = calculateFor({ startSize: "1e25", endSize: "24" })
    expect(previewAt(result, result.endWidth).size).toBe(24)
  })

  it("rejects missing, reversed, negative, and non-finite widths", () => {
    for (const settings of [
      { startWidth: "" },
      { endWidth: "Infinity" },
      { startWidth: "-1" },
      { startWidth: "320", endWidth: "320" },
      { startWidth: "1440" },
    ]) {
      expect(calculate({ ...defaultSettings, ...settings })).toEqual({
        error: "widthError",
      })
    }
  })

  it("requires both nonnegative sizes and a positive root for rem", () => {
    for (const settings of [
      { startSize: "" },
      { endSize: "Infinity" },
      { startSize: "-1" },
      { endSize: "-1" },
    ]) {
      expect(calculate({ ...defaultSettings, ...settings })).toEqual({
        error: "sizeError",
      })
    }
    expect(calculate({ ...defaultSettings, rootSize: "0" })).toEqual({
      error: "rootError",
    })
    expect(calculate({ ...defaultSettings, rootSize: " " })).toEqual({
      error: "rootError",
    })
  })

  it("reports coefficients outside finite numeric range", () => {
    expect(
      calculate({ ...defaultSettings, startWidth: "0", endWidth: "5e-324" })
    ).toEqual({ error: "rangeError" })
  })
})
