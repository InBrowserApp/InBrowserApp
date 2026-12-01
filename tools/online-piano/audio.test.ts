import { afterEach, beforeEach, expect, it, vi } from "vitest"

function node() {
  return {
    connect: vi.fn((output) => output),
    disconnect: vi.fn(),
    onended: null as (() => void) | null,
  }
}
function signal() {
  return {
    value: 0,
    setValueAtTime: vi.fn(),
    setTargetAtTime: vi.fn(),
    linearRampToValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
  }
}
function scheduled() {
  return {
    ...node(),
    start: vi.fn(),
    stop: vi.fn(),
    frequency: signal(),
    playbackRate: signal(),
  }
}
function compressor(context: object) {
  return {
    ...node(),
    context,
    threshold: signal(),
    knee: signal(),
    ratio: signal(),
    attack: signal(),
    release: signal(),
  }
}
const context = {
  createDynamicsCompressor: vi.fn((): ReturnType<typeof compressor> =>
    compressor(context)
  ),
  createBufferSource: vi.fn(scheduled),
  createOscillator: vi.fn(scheduled),
  createGain: vi.fn(() => ({ ...node(), gain: signal() })),
  destination: {},
  currentTime: 5,
  state: "running",
  resume: vi.fn(async () => {}),
  close: vi.fn(async () => {}),
}
const fetchSample = vi.fn()
const decode = vi.fn()
const buffer = { duration: 42 }

function pending<T>() {
  let resolve!: (value: T) => void
  const promise = new Promise<T>((complete) => {
    resolve = complete
  })
  return { promise, resolve }
}

beforeEach(() => {
  vi.resetModules()
  vi.clearAllMocks()
  fetchSample.mockReset()
  decode.mockReset()
  fetchSample.mockResolvedValue({
    ok: true,
    arrayBuffer: async () => new ArrayBuffer(8),
  })
  decode.mockResolvedValue(buffer)
  context.state = "running"
  vi.stubGlobal("fetch", fetchSample)
  vi.stubGlobal("AudioContext", function () {
    return context
  })
  vi.stubGlobal("OfflineAudioContext", function () {
    return { decodeAudioData: decode }
  })
})
afterEach(() => vi.unstubAllGlobals())

it("decodes one bank once and plays live notes from the nearest sample with a release", async () => {
  const { loadSound, openPianoAudio } = await import("./audio")
  expect(await loadSound("grand")).toBe(buffer)
  expect(await loadSound("grand")).toBe(buffer)
  expect(fetchSample).toHaveBeenCalledOnce()
  const piano = openPianoAudio(vi.fn())
  const output = context.createDynamicsCompressor.mock.results[0]!.value
  expect(output.connect).toHaveBeenCalledWith(context.destination)
  expect(output.threshold.value).toBe(-8)
  expect(output.ratio.value).toBe(12)
  piano.playLive({ type: "key", note: 63, velocity: 90, time: 0 })
  const source = context.createBufferSource.mock.results[0]!.value
  expect(
    context.createGain.mock.results[0]!.value.connect
  ).toHaveBeenCalledWith(output)
  expect(source.start).toHaveBeenCalledWith(5, 21, 3)
  expect(source.playbackRate.value).toBeCloseTo(2 ** (-3 / 12))
  piano.playLive({ type: "key", note: 63, velocity: 0, time: 0 })
  expect(source.stop).toHaveBeenCalledWith(5.306)
  source.onended!()
  expect(source.disconnect).toHaveBeenCalledOnce()
  expect(
    context.createGain.mock.results[0]!.value.disconnect
  ).toHaveBeenCalledOnce()
  piano.close()
  expect(context.close).toHaveBeenCalledOnce()
})

it("warms the second bank and releases a tap when the sound arrives", async () => {
  const { loadSound, openPianoAudio } = await import("./audio")
  const state = vi.fn()
  const piano = openPianoAudio(state)
  piano.setSound("electric")
  context.state = "suspended"
  piano.playLive({ type: "key", note: 108, velocity: 60, time: 0 })
  piano.playLive({ type: "key", note: 108, velocity: 0, time: 0 })
  expect(state).toHaveBeenCalledWith("loadingSound")
  expect(context.resume).toHaveBeenCalledOnce()
  await loadSound("electric")
  await vi.waitFor(() =>
    expect(context.createBufferSource).toHaveBeenCalledOnce()
  )
  expect(state).toHaveBeenLastCalledWith(undefined)
  const source = context.createBufferSource.mock.results[0]!.value
  expect(source.start).toHaveBeenCalledWith(5, 39, 3)
  expect(source.stop.mock.calls[0]![0]).toBeCloseTo(5.36)
})

it("keeps held notes and the latest tap when a cold bank finishes loading", async () => {
  const { loadSound, openPianoAudio } = await import("./audio")
  const decoded = pending<typeof buffer>()
  decode.mockReturnValueOnce(decoded.promise)
  const piano = openPianoAudio(vi.fn())
  piano.playLive({ type: "key", note: 60, velocity: 84, time: 0 })
  for (const note of [48, 54, 72]) {
    piano.playLive({ type: "key", note, velocity: 84, time: 0 })
    piano.playLive({ type: "key", note, velocity: 0, time: 0 })
  }
  decoded.resolve(buffer)
  await loadSound("grand")
  await vi.waitFor(() =>
    expect(context.createBufferSource).toHaveBeenCalledTimes(2)
  )
  const sources = context.createBufferSource.mock.results.map(
    ({ value }) => value
  )
  expect(sources.map((source) => source.start.mock.calls[0]![1])).toEqual([
    18, 24,
  ])
  expect(sources[0]!.stop).not.toHaveBeenCalled()
  expect(sources[1]!.stop).toHaveBeenCalled()
})

it("plays a warm key immediately without surfacing a stale bank error", async () => {
  const { loadSound, openPianoAudio } = await import("./audio")
  await loadSound("electric")
  const fetchGrand = pending<{ ok: false }>()
  fetchSample.mockReturnValueOnce(fetchGrand.promise)
  const status = vi.fn()
  const piano = openPianoAudio(status)
  piano.playLive({ type: "key", note: 60, velocity: 84, time: 0 })
  const grand = loadSound("grand")
  expect(status).toHaveBeenLastCalledWith("loadingSound")

  piano.setSound("electric")
  piano.playLive({ type: "key", note: 64, velocity: 84, time: 0 })
  expect(context.createBufferSource).toHaveBeenCalledOnce()
  expect(context.resume).not.toHaveBeenCalled()

  fetchGrand.resolve({ ok: false })
  await expect(grand).rejects.toThrow("Piano sample download failed")
  await Promise.resolve()
  expect(status).toHaveBeenLastCalledWith(undefined)
})

it("does not start a cleared note and allows a failed sound bank to load on retry", async () => {
  const { openPianoAudio } = await import("./audio")
  fetchSample.mockResolvedValueOnce({ ok: false })
  const state = vi.fn()
  const piano = openPianoAudio(state)
  piano.playLive({ type: "key", note: 60, velocity: 84, time: 0 })
  await vi.waitFor(() => expect(state).toHaveBeenLastCalledWith("soundError"))
  piano.releaseAll()
  piano.playLive({ type: "key", note: 21, velocity: 84, time: 0 })
  piano.playLive({ type: "key", note: 21, velocity: 0, time: 0 })
  piano.releaseAll()
  await vi.waitFor(() => expect(state).toHaveBeenLastCalledWith(undefined))
  expect(context.createBufferSource).not.toHaveBeenCalled()
  piano.playLive({ type: "key", note: 21, velocity: 84, time: 0 })
  expect(context.createBufferSource).toHaveBeenCalledOnce()
  expect(
    context.createBufferSource.mock.results[0]!.value.start
  ).toHaveBeenCalledWith(5, 0, 3)
})

it("schedules raw replay timing, holds releases under the pedal, and stops scheduled sources", async () => {
  const { openPianoAudio } = await import("./audio")
  const piano = openPianoAudio(vi.fn())
  const start = await piano.loadTake({
    bpm: 120,
    sound: "grand",
    duration: 1,
    events: [
      { type: "pedal", time: 0, down: true },
      { type: "key", time: 0.1, note: 60, velocity: 76 },
      { type: "key", time: 0.3, note: 60, velocity: 0 },
      { type: "pedal", time: 0.5, down: false },
      { type: "key", time: 0.7, note: 67, velocity: 84 },
      { type: "key", time: 1, note: 67, velocity: 0 },
    ],
  })
  const stop = start()
  const [first, second] = context.createBufferSource.mock.results.map(
    ({ value }) => value
  )
  expect(first!.start.mock.calls[0]![0]).toBeCloseTo(5.125)
  expect(first!.stop.mock.calls[0]![0]).toBeCloseTo(5.825)
  expect(second!.start.mock.calls[0]![0]).toBeCloseTo(5.725)
  first!.onended!()
  stop()
  expect(first!.stop).toHaveBeenCalledOnce()
  expect(second!.stop).toHaveBeenLastCalledWith(5)
})

it("schedules a short audible metronome click with a downbeat accent", async () => {
  const { openPianoAudio } = await import("./audio")
  const piano = openPianoAudio(vi.fn())
  const output = context.createDynamicsCompressor.mock.results[0]!.value
  const cancel = piano.click(5.25, true)
  piano.click(5.75, false)
  const sounds = context.createOscillator.mock.results.map(({ value }) => value)
  expect(sounds.map((sound) => sound.frequency.value)).toEqual([1420, 960])
  expect(
    context.createGain.mock.results[0]!.value.connect
  ).toHaveBeenCalledWith(output)
  expect(sounds[0]!.start).toHaveBeenCalledWith(5.25)
  cancel()
  expect(sounds[0]!.stop).toHaveBeenLastCalledWith(5)
  sounds[0]!.onended!()
  expect(sounds[0]!.disconnect).toHaveBeenCalledOnce()
})
