/// <reference lib="es2024.promise" />
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import { draw, intervals, playPair } from "./core/ears"

function oscillator() {
  return {
    frequency: { value: 0 },
    connect: vi.fn().mockReturnThis(),
    start: vi.fn(),
    stop: vi.fn(),
    onended: vi.fn(),
  }
}
const tones: ReturnType<typeof oscillator>[] = []
const resume = vi.fn(async () => {})
const close = vi.fn()
class Audio {
  currentTime = 0
  close = close
  resume = resume
  createGain() {
    return {
      gain: { setValueAtTime: vi.fn(), linearRampToValueAtTime: vi.fn() },
    }
  }
  createOscillator() {
    const tone = oscillator()
    tones.push(tone)
    return tone
  }
}
afterEach(() => {
  cleanup()
  tones.length = 0
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
  vi.clearAllMocks()
  vi.useRealTimers()
})
function exercise() {
  vi.stubGlobal("AudioContext", Audio)
  vi.spyOn(Math, "random").mockReturnValue(0)
  return render(<Client lang="en" messages={m} />)
}
const btn = (name: string) => screen.getByRole("button", { name })
async function click(name: string) {
  await act(async () => {
    fireEvent.click(btn(name))
  })
}
function finish() {
  act(() => {
    tones.at(-1)!.onended()
  })
}

test("schedules melodic and simultaneous intervals on the audio clock", () => {
  const audio = new Audio() as unknown as AudioContext
  playPair(audio, { root: 69, interval: "octave" }, "down", vi.fn())
  expect(tones[0]!.frequency.value).toBe(440)
  expect(tones[1]!.frequency.value).toBe(220)
  expect(tones[1]!.start).toHaveBeenCalledWith(0.79)
  playPair(audio, { root: 69, interval: "fifth" }, "together", vi.fn())
  expect(tones[3]!.frequency.value).toBeCloseTo(659.255)
  expect(tones[3]!.start).toHaveBeenCalledWith(0.04)
  expect(draw(intervals, { root: 60, interval: "octave" }).root).not.toBe(60)
})
test("scores once, replays and compares at the same root, then resets settings", async () => {
  exercise()
  expect(btn(m.minorThird)).toHaveProperty("disabled", true)
  await click(m.play)
  finish()
  await click(m.again)
  finish()
  await click(m.majorThird)
  expect(btn(m.minorThird)).toHaveProperty("disabled", true)
  expect(document.activeElement).toBe(btn(m.next))
  screen.getByText("0 / 1")
  await click(m.compare)
  expect(tones[4]!.frequency.value).toBe(tones[0]!.frequency.value)
  expect(tones[5]!.frequency.value).toBeCloseTo(329.628)
  finish()
  await click(m.again)
  expect(tones[7]!.frequency.value).toBe(tones[1]!.frequency.value)
  finish()
  await click(m.next)
  finish()
  await click(m.minorThird)
  screen.getByText("1 / 2")
  fireEvent.change(screen.getByLabelText(m.mode), { target: { value: "down" } })
  screen.getByText("0 / 0")
  fireEvent.change(screen.getByLabelText(m.set), { target: { value: "all" } })
  btn(m.tritone)
  await click(m.play)
  await click(m.stop)
  finish()
  expect(btn(m.tritone)).toHaveProperty("disabled", true)
})
test("recovers after failed playback and ignores a stale resume", async () => {
  const view = exercise()
  resume.mockRejectedValueOnce(new Error())
  await click(m.play)
  screen.getByRole("alert")
  const pending = Promise.withResolvers<void>()
  resume.mockReturnValueOnce(pending.promise)
  await click(m.play)
  await click(m.reset)
  pending.resolve()
  await act(async () => {})
  expect(tones).toHaveLength(0)
  const stale = Promise.withResolvers<void>()
  resume.mockReturnValueOnce(stale.promise)
  await click(m.play)
  await click(m.stop)
  stale.reject(new Error())
  await act(async () => {})
  expect(screen.queryByRole("alert")).toBeNull()
  await click(m.play)
  view.unmount()
  expect(close).toHaveBeenCalledTimes(4)
})

test("times out a pending start without interrupting its replacement", async () => {
  vi.useFakeTimers()
  exercise()
  const pending = Promise.withResolvers<void>()
  resume.mockReturnValueOnce(pending.promise)
  await click(m.play)
  await act(async () => {
    await vi.advanceTimersByTimeAsync(5000)
  })
  screen.getByRole("alert")
  expect(close).toHaveBeenCalledTimes(1)
  await click(m.play)
  pending.resolve()
  await act(async () => {})
  expect(tones).toHaveLength(2)
  finish()
  await click(m.majorThird)
  resume.mockRejectedValueOnce(new Error())
  await click(m.compare)
  screen.getByRole("alert")
  screen.getByText("0 / 1")
  await click(m.compare)
  finish()
  expect(tones.at(-1)!.frequency.value).toBeCloseTo(329.628)
  screen.getByText("0 / 1")
})
