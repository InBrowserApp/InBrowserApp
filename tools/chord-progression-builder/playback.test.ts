import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { example } from "./core/progression"
import { playProgression } from "./playback"

function mockAudio() {
  const tone = {
    frequency: { value: 0 },
    connect: vi.fn((node: unknown) => node),
    disconnect: vi.fn(),
    onended: null as (() => void) | null,
    start: vi.fn(),
    stop: vi.fn(),
  }
  const volume = {
    connect: vi.fn(),
    disconnect: vi.fn(),
    gain: {
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
      exponentialRampToValueAtTime: vi.fn(),
    },
  }
  const clock = {
    currentTime: 0,
    resume: vi.fn().mockResolvedValue(undefined),
    createOscillator: vi.fn(() => tone),
    createGain: vi.fn(() => volume),
    destination: {},
  }
  return { clock, context: clock as unknown as AudioContext, tone, volume }
}

describe("chord progression playback", () => {
  let frame: FrameRequestCallback
  const cancel = vi.fn()
  const sequence = { ...example, degrees: [0, 4], tempo: 120, beats: 1 }

  beforeEach(() => {
    vi.useFakeTimers()
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      frame = callback
      return 1
    })
    vi.stubGlobal("cancelAnimationFrame", cancel)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
    vi.clearAllMocks()
  })

  it("schedules full chords independently of the visual playhead and stops once", async () => {
    const { clock, context, tone, volume } = mockAudio()
    const active = vi.fn()
    const done = vi.fn()
    await playProgression(
      context,
      { ...sequence, loop: false },
      new AbortController().signal,
      active,
      done
    )
    expect(tone.start.mock.calls).toEqual([[0.055], [0.055], [0.055]])
    expect(tone.stop).toHaveBeenLastCalledWith(0.555)
    expect(volume.gain.linearRampToValueAtTime.mock.calls[0]![0]).toBe(0.09)
    tone.onended?.()
    expect(volume.disconnect).toHaveBeenCalledOnce()
    expect(active).not.toHaveBeenCalled()
    frame(0)
    clock.currentTime = 0.4
    vi.advanceTimersByTime(25)
    expect(tone.start.mock.calls.slice(3)).toEqual([[0.555], [0.555], [0.555]])
    frame(0)
    clock.currentTime = 0.6
    frame(0)
    frame(0)
    expect(active.mock.calls).toEqual([[0], [1]])
    clock.currentTime = 1.08
    frame(0)
    expect(active.mock.calls).toEqual([[0], [1]])
    vi.advanceTimersByTime(25)
    expect(done).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)
  })

  it("loops the chord sequence, skips elapsed onsets after a stall, and cancels", async () => {
    const { clock, context, tone } = mockAudio()
    const run = new AbortController()
    const active = vi.fn()
    const done = vi.fn()
    await playProgression(context, sequence, run.signal, active, done)
    clock.currentTime = 0.98
    vi.advanceTimersByTime(25)
    expect(tone.start.mock.calls.slice(3)).toEqual([[1.055], [1.055], [1.055]])
    clock.currentTime = 1.09
    frame(0)
    expect(active).toHaveBeenLastCalledWith(0)
    expect(done).not.toHaveBeenCalled()
    run.abort()
    expect(cancel).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)
  })

  it("does not schedule notes if stopped before audio unlocks", async () => {
    const { clock, context } = mockAudio()
    const run = new AbortController()
    const resume = playProgression(
      context,
      sequence,
      run.signal,
      vi.fn(),
      vi.fn()
    )
    run.abort()
    await resume
    expect(clock.createOscillator).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})
