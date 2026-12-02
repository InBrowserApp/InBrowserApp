import { afterEach, describe, expect, it, vi } from "vitest"
import type { Score } from "./core/score"
import { playScore } from "./playback"

const score: Score = {
  clef: "treble",
  tempo: 120,
  notes: [
    { pitch: 69, length: "quarter" },
    { pitch: null, length: "eighth" },
    { pitch: 72, length: "sixteenth" },
  ],
}

function mockAudio() {
  const clock = {
    currentTime: 10,
    destination: {},
    resume: vi.fn<() => Promise<void>>().mockResolvedValue(undefined),
    createOscillator: vi.fn(() => ({
      frequency: { value: 0 },
      type: "",
      connect: vi.fn((target: unknown) => target),
      start: vi.fn(),
      stop: vi.fn(),
    })),
    createGain: vi.fn(() => ({
      connect: vi.fn(),
      gain: {
        setValueAtTime: vi.fn(),
        linearRampToValueAtTime: vi.fn(),
        exponentialRampToValueAtTime: vi.fn(),
      },
    })),
  }
  return { clock, context: clock as unknown as AudioContext }
}

function mockFrames() {
  const pending = new Map<number, FrameRequestCallback>()
  let nextId = 0
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
    pending.set(++nextId, callback)
    return nextId
  })
  vi.stubGlobal("cancelAnimationFrame", (id: number) => pending.delete(id))
  return {
    pending,
    draw() {
      const callbacks = [...pending.values()]
      pending.clear()
      for (const callback of callbacks) callback(0)
    },
  }
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe("sheet music playback", () => {
  it.each([
    { tempo: 120, secondStart: 10.8, release: 10.905 },
    { tempo: 300, secondStart: 10.35, release: 10.3875 },
  ])(
    "schedules pitch, rest and envelope at $tempo BPM",
    async ({ tempo, secondStart, release }) => {
      const { clock, context } = mockAudio()
      mockFrames()
      const controller = new AbortController()
      await playScore(
        context,
        { ...score, tempo },
        controller.signal,
        vi.fn(),
        vi.fn()
      )

      expect(clock.resume).toHaveBeenCalledOnce()
      expect(clock.createOscillator).toHaveBeenCalledTimes(2)
      expect(clock.createGain).toHaveBeenCalledTimes(2)

      const first = clock.createOscillator.mock.results[0]!.value
      const second = clock.createOscillator.mock.results[1]!.value
      const volume = clock.createGain.mock.results[1]!.value
      expect(first.start).toHaveBeenCalledExactlyOnceWith(10.05)
      expect(first.frequency.value).toBe(440)
      expect(second.type).toBe("triangle")
      expect(second.frequency.value).toBeCloseTo(523.25)
      expect(second.start.mock.calls[0]![0]).toBeCloseTo(secondStart, 6)
      expect(second.stop.mock.calls[0]![0]).toBeCloseTo(release, 6)
      expect(second.connect).toHaveBeenCalledExactlyOnceWith(volume)
      expect(volume.connect).toHaveBeenCalledExactlyOnceWith(clock.destination)
      expect(volume.gain.setValueAtTime.mock.calls[0]![0]).toBe(0)
      expect(volume.gain.setValueAtTime.mock.calls[0]![1]).toBeCloseTo(
        secondStart,
        6
      )
      expect(volume.gain.linearRampToValueAtTime.mock.calls[0]![1]).toBeCloseTo(
        secondStart + 0.008,
        6
      )
      expect(
        volume.gain.exponentialRampToValueAtTime.mock.calls[0]![1]
      ).toBeCloseTo(release, 6)

      controller.abort()
    }
  )

  it("highlights the current event from the audio clock and ends once", async () => {
    const { clock, context } = mockAudio()
    const { draw, pending } = mockFrames()
    const highlight = vi.fn()
    const ended = vi.fn()
    await playScore(
      context,
      score,
      new AbortController().signal,
      highlight,
      ended
    )

    expect(highlight).not.toHaveBeenCalled()
    clock.currentTime = 10.05
    draw()
    draw()
    clock.currentTime = 10.6
    draw()
    clock.currentTime = 10.81
    draw()
    expect(highlight.mock.calls).toEqual([[0], [1], [2]])
    expect(ended).not.toHaveBeenCalled()

    clock.currentTime = 10.93
    draw()
    draw()
    expect(ended).toHaveBeenCalledOnce()
    expect(pending.size).toBe(0)
  })

  it("leaves no scheduled notes or frames when stopped during resume", async () => {
    const { clock, context } = mockAudio()
    const { pending } = mockFrames()
    const controller = new AbortController()
    let finishResume!: () => void
    clock.resume.mockReturnValue(
      new Promise<void>((resolve) => {
        finishResume = resolve
      })
    )
    const run = playScore(context, score, controller.signal, vi.fn(), vi.fn())
    controller.abort()
    finishResume()
    await run

    expect(clock.createOscillator).not.toHaveBeenCalled()
    expect(pending.size).toBe(0)
  })

  it("cancels a pending frame when stopped after starting", async () => {
    const { clock, context } = mockAudio()
    const { draw, pending } = mockFrames()
    const controller = new AbortController()
    const highlight = vi.fn()
    const ended = vi.fn()
    await playScore(context, score, controller.signal, highlight, ended)
    expect(pending.size).toBe(1)

    controller.abort()
    clock.currentTime = 20
    draw()
    expect(pending.size).toBe(0)
    expect(highlight).not.toHaveBeenCalled()
    expect(ended).not.toHaveBeenCalled()
  })
})
