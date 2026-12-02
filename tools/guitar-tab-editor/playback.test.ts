import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import { emptyBar, type Tab } from "./core/tab"
import { playTab } from "./playback"

function mockAudio() {
  const osc = {
    frequency: { value: 0 },
    setPeriodicWave: vi.fn(),
    connect: vi.fn((target: unknown) => target),
    disconnect: vi.fn(),
    start: vi.fn(),
    stop: vi.fn(),
    onended: null as (() => void) | null,
  }
  const gain = {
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
    createPeriodicWave: vi.fn(),
    createOscillator: vi.fn(() => osc),
    createGain: vi.fn(() => gain),
    destination: {},
  }
  return { clock, context: clock as unknown as AudioContext, osc, gain }
}

function tabWithNotes(...steps: number[]): Tab {
  const bar = emptyBar()
  for (const step of steps) bar[step]![5] = 0
  return { bars: [bar], tuning: "dropD", tempo: 120 }
}

describe("guitar tab playback", () => {
  let draw: FrameRequestCallback
  const cancelFrame = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
    vi.useFakeTimers()
    vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) => {
      draw = callback
      return 1
    })
    vi.stubGlobal("cancelAnimationFrame", cancelFrame)
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.unstubAllGlobals()
  })

  it("schedules notes without a visual frame and skips elapsed attacks after a stall", async () => {
    const { clock, context, osc, gain } = mockAudio()
    const controller = new AbortController()
    const highlight = vi.fn()
    await playTab(
      context,
      tabWithNotes(0, 1, 2, 3),
      controller.signal,
      highlight,
      vi.fn()
    )

    expect(osc.start).toHaveBeenCalledExactlyOnceWith(0.055)
    expect(osc.stop).toHaveBeenCalledExactlyOnceWith(0.305)
    expect(osc.frequency.value).toBeCloseTo(73.42)
    osc.onended?.()
    expect(gain.disconnect).toHaveBeenCalledOnce()
    expect(highlight).not.toHaveBeenCalled()

    clock.currentTime = 0.23
    vi.advanceTimersByTime(25)
    expect(osc.start).toHaveBeenLastCalledWith(0.305)
    expect(highlight).not.toHaveBeenCalled()

    clock.currentTime = 0.66
    vi.advanceTimersByTime(25)
    expect(osc.start.mock.calls).toEqual([[0.055], [0.305], [0.805]])
    draw(0)
    draw(0)
    expect(highlight).toHaveBeenCalledExactlyOnceWith(2)

    controller.abort()
    expect(cancelFrame).toHaveBeenCalledExactlyOnceWith(1)
    expect(vi.getTimerCount()).toBe(0)
  })

  it("allows a last note to decay beyond the score before ending", async () => {
    const { clock, context, osc } = mockAudio()
    const controller = new AbortController()
    const highlight = vi.fn()
    const ended = vi.fn()
    await playTab(context, tabWithNotes(7), controller.signal, highlight, ended)
    draw(0)
    expect(highlight).not.toHaveBeenCalled()

    clock.currentTime = 1.7
    vi.advanceTimersByTime(25)
    expect(osc.start).toHaveBeenCalledExactlyOnceWith(1.805)
    expect(osc.stop.mock.calls[0]![0]).toBeCloseTo(2.2675)

    clock.currentTime = 2.1
    vi.advanceTimersByTime(25)
    draw(0)
    expect(highlight).toHaveBeenCalledExactlyOnceWith(7)
    expect(ended).not.toHaveBeenCalled()

    clock.currentTime = 2.3
    vi.advanceTimersByTime(50)
    expect(ended).toHaveBeenCalledOnce()
    expect(vi.getTimerCount()).toBe(0)
  })

  it("does not schedule audio if canceled before the context resumes", async () => {
    const { clock, context } = mockAudio()
    const controller = new AbortController()
    const start = playTab(
      context,
      tabWithNotes(0),
      controller.signal,
      vi.fn(),
      vi.fn()
    )
    controller.abort()
    await start
    expect(clock.createPeriodicWave).not.toHaveBeenCalled()
    expect(vi.getTimerCount()).toBe(0)
  })
})
