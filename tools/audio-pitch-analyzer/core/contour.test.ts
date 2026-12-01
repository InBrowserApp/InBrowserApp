import { describe, expect, it } from "vitest"
import { analyzePitch, pitchAtTime, pitchPlot, sampleRate } from "./contour"

describe("pitch contours", () => {
  it("finds two steady pitches and leaves a silence gap", () => {
    const samples = Float32Array.from(
      { length: sampleRate * 2 },
      (_, index) => {
        const t = index / sampleRate
        if (t >= 0.7 && t < 1.2) return 0
        return 0.25 * Math.sin(2 * Math.PI * (t < 0.7 ? 196 : 392) * t)
      }
    )
    const contour = analyzePitch(samples)
    expect(contour.duration).toBe(2)
    expect(contour.step).toBeCloseTo(0.04)
    expect(contour.first).toBeCloseTo(0.04)
    expect(pitchAtTime(contour, -1)).toBeCloseTo(196, 0)
    expect(pitchAtTime(contour, 0.9)).toBeNaN()
    expect(pitchAtTime(contour, 1.7)).toBeCloseTo(392, 0)
    expect(pitchAtTime(contour, 4)).toBeCloseTo(392, 0)
    const plot = pitchPlot(contour)!
    expect(plot.path.split("M")).toHaveLength(3)
    expect(plot.ticks).toHaveLength(5)
    expect(plot.ticks[0]!).toBeGreaterThan(392)
    expect(plot.ticks[4]!).toBeLessThan(196)
    expect(plot.ticks[0]! / plot.ticks[2]!).toBeCloseTo(
      plot.ticks[2]! / plot.ticks[4]!
    )
  })

  it("returns a readable range for a sustained pitch", () => {
    const contour = {
      duration: 1,
      step: 0.2,
      first: 0.1,
      pitches: Float32Array.of(220, 220, 220),
    }
    const plot = pitchPlot(contour)!
    expect(plot.path).toMatch(/^M100\.00 120\.00L/)
    expect(plot.ticks[0]!).toBeGreaterThan(220)
    expect(plot.ticks[4]!).toBeLessThan(220)
  })

  it.each([1500, 1800, 1950])("does not halve a high pitch of %i Hz", (hz) => {
    const samples = Float32Array.from(
      { length: sampleRate / 5 },
      (_, i) => 0.25 * Math.sin((2 * Math.PI * hz * i) / sampleRate)
    )
    const estimate = pitchAtTime(analyzePitch(samples), 0.1)
    expect(Math.abs(estimate - hz)).toBeLessThan(hz * 0.005)
  })

  it("does not plot silent or very short recordings", () => {
    for (const length of [0, 5, 1600]) {
      const contour = analyzePitch(new Float32Array(length))
      expect(pitchAtTime(contour, 0)).toBeNaN()
      expect(pitchPlot(contour)).toBeNull()
    }
  })
})
