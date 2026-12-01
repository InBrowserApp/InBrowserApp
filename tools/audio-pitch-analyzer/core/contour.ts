import { detectPitch } from "@workspace/pcm-audio/pitch"

export const sampleRate = 24_000
const frameSize = sampleRate * 0.08
const defaultHop = sampleRate * 0.04
const maxPoints = 12_000

export type PitchContour = {
  duration: number
  step: number
  first: number
  pitches: Float32Array<ArrayBuffer>
}

export function analyzePitch(samples: Float32Array): PitchContour {
  const hop = Math.max(defaultHop, Math.ceil(samples.length / maxPoints))
  const frames = Math.max(1, Math.floor((samples.length - frameSize) / hop) + 1)
  const pitches = new Float32Array(frames)
  for (let i = 0; i < frames; i++) {
    const start = i * hop
    pitches[i] =
      detectPitch(samples.subarray(start, start + frameSize), sampleRate) ?? NaN
  }
  return {
    duration: samples.length / sampleRate,
    step: hop / sampleRate,
    first: Math.min(samples.length, frameSize) / (2 * sampleRate),
    pitches,
  }
}

export function pitchPlot(contour: PitchContour) {
  const voiced = contour.pitches.filter(Number.isFinite)
  if (!voiced.length) return null

  const minimum = Math.log2(Math.min(...voiced))
  const maximum = Math.log2(Math.max(...voiced))
  // Keep a sustained note readable without exaggerating cents of variation.
  const middle = (minimum + maximum) / 2
  const spread = Math.max(1 / 3, (maximum - minimum) * 1.12)
  const upper = middle + spread / 2
  let path = ""
  let drawing = false
  for (const [index, pitch] of contour.pitches.entries()) {
    if (!Number.isFinite(pitch)) {
      drawing = false
      continue
    }
    const x = (
      ((contour.first + contour.step * index) * 1000) /
      contour.duration
    ).toFixed(2)
    const y = (((upper - Math.log2(pitch)) * 240) / spread).toFixed(2)
    path += `${drawing ? "L" : "M"}${x} ${y}`
    if (!drawing) path += `L${x} ${y}`
    drawing = true
  }
  return {
    path,
    ticks: Array.from({ length: 5 }, (_, i) => 2 ** (upper - (spread * i) / 4)),
  }
}

export function pitchAtTime(contour: PitchContour, seconds: number) {
  const index = Math.round((seconds - contour.first) / contour.step)
  const clamped = Math.max(0, Math.min(contour.pitches.length - 1, index))
  return contour.pitches[clamped]!
}
