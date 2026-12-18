import { test, expect, vi, afterEach } from "vitest"
import { render, screen, cleanup, act, fireEvent } from "@testing-library/react"
import Client from "./client"
import m from "./messages/en.json"
import { play } from "./core/noise"

class Audio {
  sampleRate = 8000
  currentTime = 2
  destination = {}
  resume = vi.fn(async () => {})
  close = vi.fn(async () => {})
  source = {
    connect: vi.fn(),
    loop: false,
    onended: null as (() => void) | null,
    start: vi.fn(),
    stop: vi.fn(),
  }
  createBufferSource = () => this.source
  createChannelSplitter = () => ({ connect: vi.fn() })
  channels: Float32Array[] = []
  createBuffer(count: number, size: number, sampleRate: number) {
    this.channels = Array.from({ length: count }, () => new Float32Array(size))
    return { sampleRate, getChannelData: (i: number) => this.channels[i] }
  }
  gain() {
    return {
      value: 0,
      setTargetAtTime: vi.fn(),
      setValueAtTime: vi.fn(),
      linearRampToValueAtTime: vi.fn(),
    }
  }
  gains: ReturnType<Audio["gain"]>[] = []
  createGain() {
    const gain = this.gain()
    this.gains.push(gain)
    return { gain, connect: (target: unknown) => target }
  }
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.useRealTimers()
  vi.restoreAllMocks()
})

function setup() {
  vi.useFakeTimers()
  const context = new Audio()
  vi.stubGlobal(
    "AudioContext",
    class {
      constructor() {
        return context
      }
    }
  )
  render(<Client lang="en" messages={m} />)
  return context
}
async function start() {
  await act(async () => {
    fireEvent.click(screen.getByText(m.start))
  })
}
test("starts only on request, changes live sound and fades out on stop", async () => {
  const audio = setup()
  expect(audio.resume).not.toHaveBeenCalled()
  await start()
  expect(audio.source.loop).toBe(true)
  expect(audio.source.stop).not.toHaveBeenCalled()
  expect(audio.gains[0]?.value).toBe(0.2)
  expect(audio.gains[2]?.value).toBe(1)
  fireEvent.click(screen.getByText(m.pink))
  expect(audio.gains[3]?.setTargetAtTime).toHaveBeenCalledWith(1, 2, 0.04)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "40" } })
  expect(audio.gains[0]?.setTargetAtTime).toHaveBeenCalledWith(0.4, 2, 0.015)
  fireEvent.click(screen.getByText(m.stop))
  expect(audio.gains[0]?.setTargetAtTime).toHaveBeenLastCalledWith(0, 2, 0.006)
  expect(audio.close).not.toHaveBeenCalled()
  vi.advanceTimersByTime(100)
  expect(audio.close).toHaveBeenCalledOnce()
})
test("uses playback time and schedules a stop independent of UI timers", async () => {
  const audio = setup()
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1" } })
  await start()
  expect(audio.source.stop).toHaveBeenCalledWith(62)
  expect(audio.gains[1]?.linearRampToValueAtTime).toHaveBeenCalledWith(0, 62)
  audio.currentTime = 43
  act(() => {
    vi.advanceTimersByTime(1500)
  })
  expect(screen.getByRole("timer").textContent).toContain("00:19")
  act(() => audio.source.onended!())
  expect(screen.getByRole("status").textContent).toBe(m.finished)
  expect(audio.close).toHaveBeenCalledOnce()
})
test("releases the context on page exit and ignores stale completion", async () => {
  const audio = setup()
  await start()
  const end = audio.source.onended!
  act(() => {
    window.dispatchEvent(new Event("pagehide"))
    end()
  })
  expect(audio.close).toHaveBeenCalledOnce()
  expect(screen.getByRole("status").textContent).toBe(m.quiet)
})
test("times out a blocked audio context and lets the user retry", async () => {
  const audio = setup()
  audio.resume.mockReturnValueOnce(new Promise(() => {}))
  await start()
  expect(screen.getByRole("status").textContent).toBe(m.starting)
  await act(() => vi.advanceTimersByTimeAsync(5000))
  expect(screen.getByRole("alert").textContent).toBe(m.error)
  expect(audio.close).toHaveBeenCalledOnce()
  vi.stubGlobal("AudioContext", Audio)
  await start()
  expect(screen.queryByRole("alert")).toBeNull()
})
test("limits source memory and normalizes the different spectra", () => {
  const audio = new Audio()
  audio.sampleRate = 96000
  play(audio as unknown as AudioContext, 0, "white", 10, vi.fn())
  const changes = audio.channels.map((s) => {
    expect(s.length).toBe(48000 * 20)
    let power = 0,
      delta = 0
    for (let i = 0; i < s.length; i++) {
      power += s[i]! ** 2
      delta += Math.abs(s[i]! - s[(i + 1) % s.length]!)
    }
    expect(power / s.length).toBeCloseTo(0.01, 6)
    return delta
  })
  expect(changes[0]!).toBeGreaterThan(changes[1]!)
  expect(changes[1]!).toBeGreaterThan(changes[2]!)
})

test("keeps focus and ignores repeated Enter while audio starts", async () => {
  const audio = setup()
  const button = screen.getByText(m.start)
  button.focus()
  audio.resume.mockReturnValueOnce(new Promise(() => {}))
  await start()
  expect(document.activeElement).toBe(button)
  expect(fireEvent.keyDown(button, { key: "Enter", repeat: true })).toBe(false)
  fireEvent.click(button)
  expect(audio.resume).toHaveBeenCalledOnce()
  act(() => {
    window.dispatchEvent(new Event("pagehide"))
  })
  await act(() => vi.advanceTimersByTimeAsync(5000))
  expect(screen.queryByRole("alert")).toBeNull()
})
