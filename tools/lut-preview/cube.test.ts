import { describe, expect, it } from "vitest"

import { applyCube, blendGrade, CubeError, parseCube } from "./cube"

function values(map: (r: number, g: number, b: number) => number[]) {
  const rows: string[] = []
  for (const b of [0, 1]) {
    for (const g of [0, 1]) {
      for (const r of [0, 1]) rows.push(map(r, g, b).join(" "))
    }
  }
  return rows.join("\n")
}

const identity = values((r, g, b) => [r, g, b])

describe("3D .cube preview", () => {
  it("interprets red as the fastest axis and interpolates between table entries", () => {
    const lut = parseCube(
      `\uFEFF# sample\r\nTITLE "Reorder # this title"\r\nLUT_3D_SIZE 2\r\n${values((r, g, b) => [b, r, g])}`
    )
    const original = Uint8ClampedArray.of(64, 127, 239, 107, 255, 0, 128, 201)
    const output = new Uint8ClampedArray(original.length)
    const graded = applyCube(original, lut)
    blendGrade(original, graded, 1, output)
    expect(Array.from(output)).toEqual([239, 64, 127, 107, 128, 255, 0, 201])
    blendGrade(original, graded, 0, output)
    expect(output).toEqual(original)
  })

  it("uses each declared channel domain and clamps input outside it", () => {
    const lut = parseCube(
      `DOMAIN_MIN -.5 0 .25\nLUT_3D_SIZE 2\nDOMAIN_MAX .5 2 .75\n${identity}`
    )
    const graded = applyCube(Uint8ClampedArray.of(0, 255, 255, 255), lut)
    expect(Array.from(graded)).toEqual([0.5, 0.5, 1])
  })

  it("recognizes the per-table input range used by Resolve", () => {
    const lut = parseCube(
      `LUT_3D_SIZE 2\nLUT_3D_INPUT_RANGE 2.5e-1 7.5e-1\n${identity}`
    )
    expect(lut.min).toEqual([0.25, 0.25, 0.25])
    expect(lut.max).toEqual([0.75, 0.75, 0.75])
    expect(
      Array.from(applyCube(Uint8ClampedArray.of(0, 255, 255, 255), lut))
    ).toEqual([0, 1, 1])
  })

  it("blends the grade before clamping output and retains alpha", () => {
    const original = Uint8ClampedArray.of(100, 100, 100, 90)
    const graded = Float32Array.of(2, -0.5, 0.5)
    const output = new Uint8ClampedArray(original.length)
    blendGrade(original, graded, 0.5, output)
    expect(Array.from(output)).toEqual([255, 0, 114, 90])
  })

  it("rejects missing entries, extra entries, nonfinite values and empty domains", () => {
    for (const source of [
      "LUT_3D_SIZE 2\n0 0 0",
      `LUT_3D_SIZE 2\n${identity}\n1 1 1`,
      `LUT_3D_SIZE 2\n${identity.replace("0 0 0", "0 Infinity 0")}`,
      `LUT_3D_SIZE 2\nDOMAIN_MAX 0 1 1\n${identity}`,
    ]) {
      expect(() => parseCube(source)).toThrow(new CubeError("invalidLut"))
    }
  })

  it("reports 1D, mixed, and oversized tables with a format-specific error", () => {
    for (const source of [
      "LUT_1D_SIZE 2\n0 0 0\n1 1 1",
      "LUT_3D_SIZE 2\nLUT_1D_SIZE 2",
      "LUT_3D_SIZE 66",
    ]) {
      expect(() => parseCube(source)).toThrow(new CubeError("unsupportedLut"))
    }
  })
})
