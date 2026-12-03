import { describe, expect, it } from "vitest"

import {
  analyzeSpectrogram,
  frequencyAtHeight,
  heightAtFrequency,
  MIN_LEVEL,
  ROWS,
  SAMPLE_RATE,
  type Spectrogram,
} from "./spectrogram"

function tone(seconds: number, frequency: number, amplitude: number) {
  return Float32Array.from(
    { length: seconds * SAMPLE_RATE },
    (_, index) =>
      amplitude * Math.sin((2 * Math.PI * frequency * index) / SAMPLE_RATE)
  )
}

function levelAt(plot: Spectrogram, time: number, frequency: number) {
  const row = Math.min(
    ROWS - 1,
    Math.floor(ROWS * heightAtFrequency(frequency))
  )
  const column = Math.min(
    plot.columns - 1,
    Math.floor((time / plot.duration) * plot.columns)
  )
  return plot.levels[row * plot.columns + column]
}

describe("audio spectrogram", () => {
  it("locates separate tones in time and reports their levels", () => {
    const samples = new Float32Array(4 * SAMPLE_RATE)
    samples.set(tone(2, 58.59375, 0.25))
    samples.set(tone(2, 3000, 0.5), 2 * SAMPLE_RATE)
    const plot = analyzeSpectrogram([samples])
    expect(plot.duration).toBe(4)
    expect(levelAt(plot, 1, 58.59375)).toBeCloseTo(-12.04, 1)
    expect(levelAt(plot, 3, 3000)).toBeCloseTo(-6.02, 1)
    expect(levelAt(plot, 1, 3000)).toBe(MIN_LEVEL)
    expect(levelAt(plot, 3, 58.59375)).toBe(MIN_LEVEL)
  })

  it("preserves stereo tones that cancel if mixed into mono", () => {
    const signal = tone(0.4, 1500, 0.5)
    const plot = analyzeSpectrogram([signal, signal.map((sample) => -sample)])
    expect(levelAt(plot, 0.2, 1500)).toBeCloseTo(-6.02, 1)
  })

  it("keeps a brief tone when multiple windows share a column", () => {
    const duration = 105
    const samples = new Float32Array(duration * SAMPLE_RATE)
    const start = 48.3
    samples.set(tone(0.22, 3000, 0.5), Math.round(start * SAMPLE_RATE))
    const plot = analyzeSpectrogram([samples])
    expect(plot.columns).toBeLessThan((duration * SAMPLE_RATE) / 4096)
    expect(levelAt(plot, start + 0.11, 3000)).toBeGreaterThan(-9)
    expect(levelAt(plot, start - 0.5, 3000)).toBe(MIN_LEVEL)
    expect(levelAt(plot, start + 0.5, 3000)).toBe(MIN_LEVEL)
  })

  it("renders a silent file shorter than an FFT window", () => {
    const plot = analyzeSpectrogram([new Float32Array(10)])
    expect(plot.columns).toBe(2)
    expect(plot.levels).toHaveLength(ROWS * 2)
    expect(plot.levels.every((level) => level === MIN_LEVEL)).toBe(true)
  })

  it("captures clicks at the first and last sample of a recording", () => {
    const samples = new Float32Array(SAMPLE_RATE)
    samples[0] = 1
    samples[samples.length - 1] = 1
    const plot = analyzeSpectrogram([samples])
    expect(levelAt(plot, 0, 1500)).toBeGreaterThan(-80)
    expect(levelAt(plot, 0.5, 1500)).toBe(MIN_LEVEL)
    expect(levelAt(plot, 1, 1500)).toBeGreaterThan(-80)
  })

  it("uses the same reversible logarithmic scale for ticks and readings", () => {
    expect(frequencyAtHeight(0)).toBe(24_000)
    expect(frequencyAtHeight(1)).toBe(20)
    expect(frequencyAtHeight(heightAtFrequency(60))).toBeCloseTo(60)
    expect(frequencyAtHeight(heightAtFrequency(5000))).toBeCloseTo(5000)
  })
})
