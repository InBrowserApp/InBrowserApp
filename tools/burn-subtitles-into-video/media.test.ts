import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { captionTrack } from "./core/captions"
import { burnCaptions, getDuration } from "./media"
import { drawCaption } from "./draw"

const mock = vi.hoisted(() => ({
  format: vi.fn(),
  init: vi.fn(),
  duration: vi.fn(),
  dispose: vi.fn(),
  execute: vi.fn(),
  cancel: vi.fn(),
}))
vi.mock("./draw", () => ({ drawCaption: vi.fn() }))
vi.mock("mediabunny", () => ({
  BlobSource: class {},
  Input: class {
    getFormat = mock.format
    computeDuration = mock.duration;
    [Symbol.dispose] = mock.dispose
  },
  MP4: "mp4",
  WEBM: "webm",
  BufferTarget: class {
    buffer = new ArrayBuffer(100)
  },
  Mp4OutputFormat: class {},
  WebMOutputFormat: class {},
  Output: class {},
  Conversion: { init: mock.init },
  VideoSample: class {
    constructor(_: unknown, options: object) {
      Object.assign(this, options)
    }
  },
}))

const source = new File(["data"], "clip.webm")
const style = { size: "medium", position: "bottom" } as const
const track = captionTrack([{ start: 500, end: 1500, text: "hello" }], 4)
const frame = (timestamp: number, duration = 0.04) => ({
  timestamp,
  duration,
  displayWidth: 640,
  displayHeight: 360,
  draw: vi.fn(),
})
const render = (controller = new AbortController()) =>
  burnCaptions(source, track, style, controller.signal, vi.fn())
const conversion = {
  isValid: true,
  discardedTracks: [],
  execute: mock.execute,
  cancel: mock.cancel,
}
beforeEach(() => {
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    fillRect: vi.fn(),
  } as unknown as CanvasRenderingContext2D)
  mock.format.mockResolvedValue("webm")
  mock.init.mockResolvedValue(conversion)
})
afterEach(() => {
  vi.restoreAllMocks()
  vi.resetAllMocks()
})

test("uses playback duration or computes it for a recording", async () => {
  expect(await getDuration(source, 2)).toBe(2)
  mock.duration.mockResolvedValueOnce(4).mockResolvedValueOnce(0)
  expect(await getDuration(source, Infinity)).toBe(4)
  await expect(getDuration(source, NaN)).rejects.toThrow("Missing duration")
  expect(mock.dispose).toHaveBeenCalledTimes(3)
})

test("splits held frames at subtitle boundaries and leaves uncued frames alone", async () => {
  mock.execute.mockImplementation(() => {
    const process = mock.init.mock.lastCall![0].video.process
    const blank = frame(2)
    expect(process(blank)).toBe(blank)
    expect(process(frame(0, 2))).toEqual([
      { timestamp: 0, duration: 0.5 },
      { timestamp: 0.5, duration: 1 },
      { timestamp: 1.5, duration: 0.5 },
    ])
    process(frame(1))
  })
  const result = await render()
  expect(drawCaption).toHaveBeenCalledTimes(2)
  expect(result.name).toBe("clip-captioned.webm")
  expect(result.blob.type).toBe("video/webm")
})

test("retains the MP4 container and fails when audio would be dropped", async () => {
  mock.format.mockResolvedValue("mp4")
  mock.execute.mockImplementation(() =>
    mock.init.mock.lastCall![0].video.process(frame(0.5))
  )
  expect((await render()).blob.type).toBe("video/mp4")
  mock.init.mockResolvedValue({
    ...conversion,
    discardedTracks: [
      { track: { isVideoTrack: () => false, isAudioTrack: () => true } },
    ],
  })
  await expect(render()).rejects.toThrow("Cannot preserve video and audio")
})

test("cancels encoding and rejects an output with no captioned frames", async () => {
  const controller = new AbortController()
  mock.execute.mockImplementation(() => controller.abort())
  await expect(render(controller)).rejects.toThrow(
    "No frame contains a caption"
  )
  expect(mock.cancel).toHaveBeenCalledOnce()
  expect(mock.dispose).toHaveBeenCalledOnce()
})
