import { expect, it } from "vitest"
import { createWave, presetHarmonics, presets } from "./wave"

it("uses the first eight Fourier terms of the four preset shapes", () => {
  const [sine, square, triangle, sawtooth] = presets.map(presetHarmonics)
  for (const preset of [sine, square, triangle, sawtooth]) {
    expect(preset).toHaveLength(8)
    expect(preset?.[0]).toEqual({ amplitude: 100, phase: 0 })
  }
  expect(sine?.slice(1).every((part) => part.amplitude === 0)).toBe(true)
  expect(square?.slice(1, 4)).toEqual([
    { amplitude: 0, phase: 0 },
    { amplitude: 100 / 3, phase: 0 },
    { amplitude: 0, phase: 0 },
  ])
  expect(triangle?.[2]).toEqual({ amplitude: 100 / 9, phase: 180 })
  expect(triangle?.[4]).toEqual({ amplitude: 100 / 25, phase: 0 })
  expect(sawtooth?.slice(1, 4)).toEqual([
    { amplitude: 50, phase: 180 },
    { amplitude: 100 / 3, phase: 0 },
    { amplitude: 25, phase: 180 },
  ])
})

it("maps sine phases to Web Audio sine and cosine coefficients and preview samples", () => {
  const wave = createWave([{ amplitude: 50, phase: 90 }])
  expect(wave.samples).toHaveLength(513)
  expect(Array.from(wave.real)).toEqual([0, 0.5])
  expect(wave.imaginary[1]).toBeCloseTo(0)
  expect(wave.samples[0]).toBeCloseTo(0.5)
  expect(wave.samples[128]).toBeCloseTo(0)
  expect(wave.samples[256]).toBeCloseTo(-0.5)
  expect(wave.samples[512]).toBeCloseTo(0.5)
})

it("scales loud sums consistently and keeps silence silent", () => {
  const harmonics = Array.from({ length: 8 }, () => ({
    amplitude: 100,
    phase: 90,
  }))
  const wave = createWave(harmonics)
  expect(wave.samples[0]).toBe(1)
  expect(wave.real[1]).toBe(0.125)
  expect(Math.max(...wave.samples.map(Math.abs))).toBe(1)
  const mixed = createWave([
    { amplitude: 90, phase: 32 },
    { amplitude: 100, phase: 171 },
  ])
  for (let sample = 0; sample <= 512; sample += 16) {
    const angle = (sample * Math.PI) / 256
    const reconstructed = Array.from(mixed.real).reduce(
      (sum, real, n) =>
        sum +
        real * Math.cos(n * angle) +
        mixed.imaginary[n]! * Math.sin(n * angle),
      0
    )
    expect(reconstructed).toBeCloseTo(mixed.samples[sample]!, 6)
  }
  const silence = createWave(
    harmonics.map((part) => ({ ...part, amplitude: 0 }))
  )
  expect(silence.samples.every((sample) => sample === 0)).toBe(true)
  expect(
    Array.from(silence.real).every((coefficient) => coefficient === 0)
  ).toBe(true)
})
