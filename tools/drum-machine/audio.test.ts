import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { createDrumAudio } from "./audio"
import { emptyPattern, examplePattern, toggleStep } from "./core/pattern"

function node() {
  return { connect: vi.fn(), disconnect: vi.fn() }
}
function param() {
  return { value: 0 }
}
const context = {
  sampleRate: 32000,
  currentTime: 0,
  state: "suspended",
  destination: {},
  createDynamicsCompressor: vi.fn(() => ({
    ...node(),
    attack: param(),
    release: param(),
    threshold: param(),
    ratio: param(),
    knee: param(),
  })),
  createBuffer: vi.fn((channels: number, length: number, rate: number) => ({
    duration: length / rate,
    channels,
    copyToChannel: vi.fn(),
  })),
  createBufferSource: vi.fn(() => ({
    ...node(),
    start: vi.fn(),
    buffer: null as null | { duration: number },
    onended: null as null | (() => void),
  })),
  createGain: vi.fn(() => ({ ...node(), gain: param() })),
  resume: vi.fn(async () => {}),
  close: vi.fn(async () => {}),
}
let scheduler: () => void
let animation: () => void
const setTimer = vi.fn((callback: () => void) => {
  scheduler = callback
  return 43
})
const clearTimer = vi.fn()
const requestFrame = vi.fn((callback: () => void) => {
  animation = callback
  return 18
})
const cancelFrame = vi.fn()

beforeEach(() => {
  vi.clearAllMocks()
  context.currentTime = 0
  context.state = "suspended"
  vi.stubGlobal("AudioContext", function () {
    return context
  })
  vi.stubGlobal("setInterval", setTimer)
  vi.stubGlobal("clearInterval", clearTimer)
  vi.stubGlobal("requestAnimationFrame", requestFrame)
  vi.stubGlobal("cancelAnimationFrame", cancelFrame)
})
afterEach(() => vi.unstubAllGlobals())

it("builds samples once, resumes audio, and auditions a hit at the current time", async () => {
  const audio = createDrumAudio()
  const output = context.createDynamicsCompressor.mock.results[0]!.value
  const master = context.createGain.mock.results[0]!.value
  expect(output.connect).toHaveBeenCalledWith(master)
  expect(master.gain.value).toBe(0.8)
  expect(master.connect).toHaveBeenCalledWith(context.destination)
  expect(
    context.createBuffer.mock.calls.map(([channels, length, rate]) => [
      channels,
      length / rate,
    ])
  ).toEqual([
    [1, 0.46],
    [1, 0.26],
    [1, 0.22],
    [1, 0.1],
  ])
  expect(
    context.createBuffer.mock.results.every(
      ({ value }) => value.copyToChannel.mock.calls.length === 1
    )
  ).toBe(true)
  await audio.resume()
  expect(context.resume).toHaveBeenCalledOnce()
  context.state = "running"
  await audio.resume()
  expect(context.resume).toHaveBeenCalledOnce()
  context.currentTime = 0.5
  audio.audition("clap")
  const source = context.createBufferSource.mock.results[0]!.value
  expect(source.buffer?.duration).toBe(0.22)
  expect(source.start).toHaveBeenCalledWith(0.5)
  source.onended!()
  expect(source.disconnect).toHaveBeenCalledOnce()
  audio.close()
  expect(context.close).toHaveBeenCalledOnce()
})

it("schedules the steps against the audio clock and displays only elapsed steps", () => {
  const audio = createDrumAudio()
  let pattern = examplePattern()
  let tempo = 120
  const show = vi.fn()
  const stop = audio.loop(() => ({ pattern, tempo }), show)
  const first = context.createBufferSource.mock.results
  expect(first).toHaveLength(2)
  expect(first.map(({ value }) => value.start.mock.calls[0]![0])).toEqual([
    0.025, 0.025,
  ])
  context.currentTime = 0.02
  animation()
  expect(show).not.toHaveBeenCalled()
  context.currentTime = 0.03
  animation()
  animation()
  expect(show).toHaveBeenCalledExactlyOnceWith(0)

  pattern = toggleStep(pattern, "clap", 1)
  tempo = 240
  context.currentTime = 0.07
  scheduler()
  const added = context.createBufferSource.mock.results[2]!.value
  expect(added.buffer?.duration).toBe(0.22)
  expect(added.start.mock.calls[0]![0]).toBeCloseTo(0.15)
  context.currentTime = 0.16
  animation()
  expect(show).toHaveBeenLastCalledWith(1)

  pattern = emptyPattern()
  context.currentTime = 0.8
  scheduler()
  context.currentTime = 0.85
  animation()
  expect(show).toHaveBeenLastCalledWith(12)
  expect(context.createBufferSource).toHaveBeenCalledTimes(3)
  stop()
  expect(clearTimer).toHaveBeenCalledWith(43)
  expect(cancelFrame).toHaveBeenCalledWith(18)
  expect(
    context.createGain.mock.results[1]!.value.disconnect
  ).toHaveBeenCalledOnce()
})
