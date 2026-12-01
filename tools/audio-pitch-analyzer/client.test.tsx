import { act } from "react"
import { createRoot, type Root } from "react-dom/client"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import RecordingPitchAnalyzer from "./client"
import { analyzePitch, sampleRate, type PitchContour } from "./core/contour"
import messages from "./messages/en.json"

let container: HTMLDivElement
let root: Root
const decode = vi.fn()
const terminate = vi.fn()
const stopTrack = vi.fn()
const getUserMedia = vi.fn()

class TestWorker {
  onmessage: ((event: MessageEvent<PitchContour>) => void) | null = null
  onerror: ((event: Event) => void) | null = null
  terminate = terminate
  postMessage(samples: Float32Array) {
    this.onmessage?.(
      new MessageEvent("message", { data: analyzePitch(samples) })
    )
  }
}

class TestRecorder {
  static mimeType = "audio/ogg"
  mimeType = TestRecorder.mimeType
  state = "inactive"
  ondataavailable: ((event: { data: Blob }) => void) | null = null
  onstop: (() => void) | null = null
  start() {
    this.state = "recording"
  }
  stop() {
    this.state = "inactive"
    this.ondataavailable?.({ data: new Blob(["recorded audio"]) })
    this.onstop?.()
  }
}

function tone() {
  return Float32Array.from(
    { length: sampleRate },
    (_, i) => Math.sin((i / sampleRate) * Math.PI * 2 * 220) * 0.2
  )
}

function result(channels: Float32Array[]) {
  return {
    numberOfChannels: channels.length,
    getChannelData: (index: number) => channels[index]!,
  }
}

function pending<T>() {
  let resolve!: (value: T) => void
  let reject!: (reason: unknown) => void
  const promise = new Promise<T>((complete, fail) => {
    resolve = complete
    reject = fail
  })
  return { promise, resolve, reject }
}

beforeEach(() => {
  vi.resetAllMocks()
  TestRecorder.mimeType = "audio/ogg"
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true)
  vi.stubGlobal("Worker", TestWorker)
  vi.stubGlobal("MediaRecorder", TestRecorder)
  vi.stubGlobal(
    "OfflineAudioContext",
    class {
      decodeAudioData = decode
    }
  )
  vi.stubGlobal("navigator", { mediaDevices: { getUserMedia } })
  decode.mockResolvedValue(result([tone()]))
  getUserMedia.mockResolvedValue({ getTracks: () => [{ stop: stopTrack }] })

  container = document.createElement("div")
  document.body.append(container)
  root = createRoot(container)
  act(() =>
    root.render(<RecordingPitchAnalyzer messages={messages} lang="en" />)
  )
})

afterEach(() => {
  act(() => root.unmount())
  container.remove()
  vi.unstubAllGlobals()
})

async function click(text: string) {
  const button = [...container.querySelectorAll("button")].find(
    (button) => button.textContent === text
  )!
  await act(async () => button.click())
}

async function selectFile(file: File | string) {
  const input = container.querySelector("input[type=file]")!
  Object.defineProperty(input, "files", {
    value: [typeof file === "string" ? new File(["sound"], file) : file],
    configurable: true,
  })
  await act(async () =>
    input.dispatchEvent(new Event("change", { bubbles: true }))
  )
}

describe("recording pitch analyzer", () => {
  it("plots the example and updates the playhead using the native player", async () => {
    await click(messages.example)
    expect(container.textContent).toContain("Pitch example.wav")
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    const audio = container.querySelector("audio")!
    expect(audio.getAttribute("aria-label")).toBe(messages.playback)
    act(() => {
      audio.currentTime = 0.5
      audio.dispatchEvent(new Event("timeupdate", { bubbles: true }))
    })
    expect(container.textContent).toContain("0.5 s")
    expect(container.textContent).toMatch(/220(?:\.\d)? Hz/)
    expect(terminate).toHaveBeenCalled()
  })

  it("recovers from an unreadable file and follows a louder stereo channel", async () => {
    decode.mockRejectedValueOnce(new Error("Unsupported"))
    await selectFile("bad.mp3")
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      messages.unreadable
    )
    decode.mockResolvedValueOnce(result([new Float32Array(sampleRate), tone()]))
    await selectFile("stereo.wav")
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(container.textContent).toMatch(/220(?:\.\d)? Hz/)
  })

  it.each([
    ["audio/ogg", "ogg"],
    ["audio/mp4", "m4a"],
    ["audio/webm;codecs=opus", "webm"],
  ])(
    "stops microphone tracks and analyzes a recording in %s",
    async (mimeType, extension) => {
      TestRecorder.mimeType = mimeType
      await click(messages.record)
      expect(container.textContent).toContain(messages.recording)
      expect(container.querySelector("fieldset")?.disabled).toBe(true)
      await selectFile("ignored.wav")
      expect(decode).not.toHaveBeenCalled()

      await click(messages.stop)
      expect(stopTrack).toHaveBeenCalledTimes(1)
      expect(container.textContent).toContain(`Recording.${extension}`)
      expect(container.querySelector('svg[role="img"]')).not.toBeNull()
    }
  )

  it("shows a permission error and keeps file analysis available", async () => {
    getUserMedia.mockRejectedValueOnce(new Error("Permission denied"))
    await click(messages.record)
    expect(container.querySelector('[role="alert"]')?.textContent).toBe(
      messages.micError
    )
    decode.mockResolvedValueOnce(result([new Float32Array(sampleRate)]))
    await click(messages.example)
    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(container.textContent).toContain(messages.noPitch)
    expect(container.querySelector("audio")).not.toBeNull()
  })

  it("lets a user open the example while microphone permission is pending", async () => {
    const permission = pending<{ getTracks: () => { stop: () => void }[] }>()
    getUserMedia.mockReturnValueOnce(permission.promise)
    await click(messages.record)
    expect(container.textContent).toContain(messages.starting)
    expect(container.querySelector("fieldset")?.disabled).toBe(false)

    await click(messages.example)
    expect(container.textContent).toContain("Pitch example.wav")
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()

    await act(async () =>
      permission.resolve({ getTracks: () => [{ stop: stopTrack }] })
    )
    expect(stopTrack).toHaveBeenCalledTimes(1)
    expect(container.textContent).not.toContain(messages.recording)
    expect(container.querySelector('[role="alert"]')).toBeNull()
  })

  it("does not show a late microphone denial over a selected file", async () => {
    const permission = pending<never>()
    getUserMedia.mockReturnValueOnce(permission.promise)
    await click(messages.record)
    await selectFile("chosen.wav")
    await act(async () => permission.reject(new Error("Permission denied")))

    expect(container.querySelector('[role="alert"]')).toBeNull()
    expect(container.textContent).toContain("chosen.wav")
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
  })

  it("does not decode a file whose read finished after another selection", async () => {
    const bytes = pending<ArrayBuffer>()
    const slow = new File([], "slow.wav")
    vi.spyOn(slow, "arrayBuffer").mockReturnValueOnce(bytes.promise)
    await selectFile(slow)
    expect(decode).not.toHaveBeenCalled()

    await selectFile("latest.wav")
    expect(decode).toHaveBeenCalledTimes(1)
    await act(async () => bytes.resolve(new ArrayBuffer(0)))
    expect(decode).toHaveBeenCalledTimes(1)
    expect(container.textContent).toContain("latest.wav")
    expect(container.querySelector('svg[role="img"]')).not.toBeNull()
  })
})
