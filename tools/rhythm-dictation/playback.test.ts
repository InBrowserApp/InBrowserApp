import { expect, it, vi } from "vitest"
import { queueRhythm } from "./playback"

it("schedules four separate count-in clicks, then the selected eighth-note onsets", () => {
  const tones = Array.from({ length: 7 }, () => ({
    type: "",
    frequency: { value: 0 },
    connect: vi.fn((next: unknown) => next),
    start: vi.fn(),
    stop: vi.fn(),
  }))
  const gain = {
    connect: vi.fn(),
    gain: {
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
  }
  const marker = {
    offset: { value: 1 },
    onended: null as (() => void) | null,
    connect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
  }
  let index = 0
  const audio = {
    currentTime: 5,
    destination: {},
    createOscillator: () => tones[index++]!,
    createGain: () => gain,
    createConstantSource: () => marker,
  } as unknown as AudioContext
  const done = vi.fn()
  queueRhythm(audio, 0b0100_1001, 60, done)

  expect(tones.map((tone) => tone.type)).toEqual([
    "sine",
    "sine",
    "sine",
    "sine",
    "triangle",
    "triangle",
    "triangle",
  ])
  expect(tones.map((tone) => tone.frequency.value)).toEqual([
    990, 660, 660, 660, 340, 340, 340,
  ])
  const expectedStarts = [5.045, 6.045, 7.045, 8.045, 9.045, 10.545, 12.045]
  tones.forEach((tone, position) => {
    expect(tone.start).toHaveBeenCalledOnce()
    expect(tone.start.mock.calls[0]?.[0]).toBeCloseTo(
      expectedStarts[position]!,
      8
    )
    expect(tone.stop.mock.calls[0]?.[0]).toBeCloseTo(
      expectedStarts[position]! + (position < 4 ? 0.05 : 0.09),
      8
    )
  })
  expect(marker.offset.value).toBe(0)
  expect(marker.start.mock.calls[0]?.[0]).toBeCloseTo(9.045, 8)
  expect(marker.stop.mock.calls[0]?.[0]).toBeCloseTo(13.045, 8)
  expect(marker.onended).toBe(done)
})
