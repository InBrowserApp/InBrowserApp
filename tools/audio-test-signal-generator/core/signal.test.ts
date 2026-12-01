import { describe, expect, it } from "vitest"

import { generateWav, sampleRate } from "./signal"
import type { Settings } from "./signal"

const base: Settings = {
  signal: { kind: "tone", frequency: 1000 },
  duration: 1,
  level: 25,
  channel: "both",
}

function pcm(view: DataView, frame: number, channel = 0) {
  return view.getInt16(44 + frame * 4 + channel * 2, true)
}

function crossings(view: DataView, start: number, end: number) {
  let count = 0
  for (let frame = start + 1; frame < end; frame++) {
    if (pcm(view, frame - 1) <= 0 && pcm(view, frame) > 0) count++
  }
  return count
}

describe("audio test signals", () => {
  it("writes a 48 kHz stereo WAV with the requested tone and level", () => {
    const view = new DataView(generateWav(base))
    expect(view.getUint32(0)).toBe(0x52494646)
    expect(view.getUint32(8)).toBe(0x57415645)
    expect(view.getUint16(20, true)).toBe(1)
    expect(view.getUint16(22, true)).toBe(2)
    expect(view.getUint32(24, true)).toBe(48000)
    expect(view.getUint16(34, true)).toBe(16)
    expect(view.getUint32(40, true)).toBe(48000 * 4)
    expect(pcm(view, 492)).toBe(8192)
    expect(pcm(view, 492, 1)).toBe(8192)
    expect(crossings(view, 4800, 24000)).toBe(400)
  })

  it("routes a tone to the left channel only", () => {
    const view = new DataView(generateWav({ ...base, channel: "left" }))
    expect(pcm(view, 492)).toBe(8192)
    expect(pcm(view, 492, 1)).toBe(0)
  })

  it("routes white noise to the right channel and fades both endpoints", () => {
    const view = new DataView(
      generateWav(
        {
          ...base,
          channel: "right",
          signal: { kind: "whiteNoise" },
        },
        () => 0.75
      )
    )
    expect(pcm(view, 0, 1)).toBe(0)
    expect(pcm(view, 120, 1)).toBe(2048)
    expect(pcm(view, 240, 1)).toBe(4096)
    expect(pcm(view, 240)).toBe(0)
    expect(pcm(view, sampleRate - 121, 1)).toBe(2048)
    expect(pcm(view, sampleRate - 1, 1)).toBe(0)
  })

  it("supports ascending and descending logarithmic sweeps", () => {
    for (const [startFrequency, endFrequency, early, late] of [
      [100, 400, 29, 85],
      [400, 100, 85, 29],
    ] as const) {
      const view = new DataView(
        generateWav({
          ...base,
          signal: { kind: "sweep", startFrequency, endFrequency },
        })
      )
      expect(crossings(view, 0, 12000)).toBeCloseTo(early, -1)
      expect(crossings(view, 36000, 48000)).toBeCloseTo(late, -1)
    }
  })

  it("treats a sweep with equal endpoints as a tone and allows silence", () => {
    expect(
      new Uint8Array(
        generateWav({
          ...base,
          signal: { kind: "sweep", startFrequency: 1000, endFrequency: 1000 },
        })
      )
    ).toEqual(new Uint8Array(generateWav(base)))
    expect(
      new Uint8Array(generateWav({ ...base, level: 0 }), 44).every(
        (byte) => byte === 0
      )
    ).toBe(true)
  })
})
