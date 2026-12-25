import { expect, test } from "vitest"
import { envelope, waveform } from "./wave"

test("preserves opposite channels and catches final transients in uneven bins", () => {
  const a = new Float32Array(4801)
  const b = new Float32Array(4801)
  a[1] = 0.25
  b[1] = -0.25
  b[4800] = -0.5
  const peaks = envelope([a, b]) as Float32Array
  expect(peaks[0]).toBe(0.5)
  expect(peaks[2399]).toBe(1)
  expect(peaks.filter(Boolean)).toHaveLength(2)
})
test("expands very short clips across the full image", () => {
  const levels = envelope([Float32Array.of(-1, 0.25)]) as Float32Array
  expect(levels.slice(0, 1200).every((n) => n === 1)).toBe(true)
  expect(levels.slice(1200).every((n) => n === 0.25)).toBe(true)
})
test("distinguishes silence from nonfinite samples", () => {
  expect(envelope([new Float32Array(4)])).toBe("silent")
  expect(envelope([Float32Array.of(NaN)])).toBe("error")
})
test("bars retain the largest peak in each interval and a small baseline", () => {
  const a = new Float32Array(2400)
  a[15] = 1
  const bars = waveform(a, true, 800)
  expect(bars.startsWith("M3 0h10v800h-10ZM19 395h10v10h-10Z")).toBe(true)
  expect(bars.match(/M/g)).toHaveLength(150)
  const solid = waveform(a, false, 1350)
  expect(solid).toContain("M15 0h1v1350h-1Z")
  expect(solid.match(/M/g)).toHaveLength(2400)
})
