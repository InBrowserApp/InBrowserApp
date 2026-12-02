import { describe, expect, it } from "vitest"

import {
  analyzeFrame,
  colorTargets,
  sampleDimensions,
  toLumaAndChroma,
  vectorSize,
  waveformHeight,
  waveformWidth,
} from "./scopes"

describe("video scopes", () => {
  it("uses Rec.709 coefficients and places neutral chroma at the center", () => {
    expect(toLumaAndChroma(1, 0, 0)).toEqual({
      luma: 0.2126,
      cb: -0.2126 / 1.8556,
      cr: 0.5,
    })
    expect(toLumaAndChroma(0, 1, 0).luma).toBeCloseTo(0.7152)
    expect(toLumaAndChroma(0, 0, 1).cb).toBeCloseTo(0.5)
    const pixels = Uint8ClampedArray.of(
      0,
      0,
      0,
      255,
      128,
      128,
      128,
      255,
      255,
      255,
      255,
      255
    )
    const { vectorscope } = analyzeFrame(pixels, 3, 1)
    const center = (vectorSize - 1) / 2
    expect(vectorscope[center * vectorSize + center]).toBe(3)
    expect(vectorscope.filter(Boolean)).toHaveLength(1)
  })

  it("maps black and white to opposite luma levels and preserves horizontal position", () => {
    const pixels = Uint8ClampedArray.of(0, 0, 0, 255, 255, 255, 255, 255)
    const { waveform, range } = analyzeFrame(pixels, 2, 1)
    expect(waveform[(waveformHeight - 1) * waveformWidth]).toBe(1)
    expect(waveform[waveformWidth - 1]).toBe(1)
    expect(range).toEqual({ minimum: 0, maximum: 1 })
  })

  it("aligns 75% color bars with the corresponding targets", () => {
    const pixels = Uint8ClampedArray.of(
      191,
      0,
      0,
      255,
      191,
      0,
      191,
      255,
      0,
      0,
      191,
      255,
      0,
      191,
      191,
      255,
      0,
      191,
      0,
      255,
      191,
      191,
      0,
      255
    )
    const { vectorscope } = analyzeFrame(pixels, 6, 1)
    for (const target of colorTargets) {
      const x = Math.round(target.x * (vectorSize - 1))
      const y = Math.round(target.y * (vectorSize - 1))
      const nearby = [-1, 0, 1].flatMap((dy) =>
        [-1, 0, 1].map((dx) => vectorscope[(y + dy) * vectorSize + x + dx]!)
      )
      expect(nearby.reduce((total, count) => total + count, 0)).toBe(1)
    }
    expect(colorTargets[0]!.x).toBeLessThan(0.5)
    expect(colorTargets[0]!.y).toBeLessThan(0.5)
    expect(colorTargets[3]!.x).toBeGreaterThan(0.5)
    expect(colorTargets[3]!.y).toBeGreaterThan(0.5)
  })

  it("ignores transparent pixels and handles a single-column frame", () => {
    expect(
      analyzeFrame(Uint8ClampedArray.of(255, 0, 0, 0), 1, 1).range
    ).toBeNull()
    const { waveform, range } = analyzeFrame(
      Uint8ClampedArray.of(0, 0, 0, 255),
      1,
      1
    )
    expect(
      waveform[(waveformHeight - 1) * waveformWidth + waveformWidth / 2]
    ).toBe(1)
    expect(range).toEqual({ minimum: 0, maximum: 0 })
  })

  it("bounds sample size without changing the proportions", () => {
    expect(sampleDimensions(1920, 1080)).toEqual({ width: 640, height: 360 })
    expect(sampleDimensions(1080, 1920)).toEqual({ width: 360, height: 640 })
    expect(sampleDimensions(32, 24)).toEqual({ width: 32, height: 24 })
  })
})
