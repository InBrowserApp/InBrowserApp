import { beforeEach, expect, it, vi } from "vitest"
import { centeredCrop, cropPixels, rotateCrop } from "./geometry"
import { exportCrop, hasSingleVideoTrack, readFallbackFrame } from "./media"

const fake = vi.hoisted(() => ({
  input: "/input/source",
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  close: vi.fn(),
  getVideoTracks: vi.fn(),
  dispose: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({ openLocalMedia: async () => fake }))
vi.mock("mediabunny", () => ({
  Input: class {
    getVideoTracks = fake.getVideoTracks
    dispose = fake.dispose
  },
  BlobSource: class {},
  MP4: {},
  QTFF: {},
  WEBM: {},
}))

const file = new File([], "clip.mov")
const signal = new AbortController().signal
const size = { width: 640, height: 360 }

function probe(...streams: object[]) {
  return JSON.stringify({
    streams: streams.map((stream, index) => ({ index, ...stream })),
  })
}

beforeEach(() => {
  vi.resetAllMocks()
  fake.ffmpeg.ffprobe.mockResolvedValue(-1)
  fake.ffmpeg.exec.mockResolvedValue(0)
  fake.ffmpeg.readFile.mockImplementation(async (path: string) =>
    path === "source.json" ? probe(size) : Uint8Array.of(1, 2, 3)
  )
})

it("rotates an off-center crop and keeps tiny edge selections in bounds", () => {
  const crop = { x: 10, y: 20, width: 40, height: 30, unit: "%" } as const
  const turned = rotateCrop(crop, 90)
  expect(turned).toEqual({ x: 50, y: 10, width: 30, height: 40, unit: "%" })
  expect(rotateCrop(turned, 270)).toEqual(crop)
  expect(
    cropPixels({ ...crop, x: 100, y: 100, width: 1, height: 1 }, size)
  ).toEqual({
    x: 638,
    y: 358,
    width: 2,
    height: 2,
  })
})

it.each([
  [
    {
      width: 720,
      height: 480,
      sample_aspect_ratio: "8:9",
      side_data_list: [{ rotation: 90 }],
    },
    { width: 480, height: 640 },
    "scale=480:640,setsar=1",
  ],
  [
    { width: 1920, height: 1080, sample_aspect_ratio: "0:1" },
    { width: 1920, height: 1080 },
    "scale=1280:720,setsar=1",
  ],
  [{ width: 641, height: 361 }, size, "scale=640:360,setsar=1"],
])("reads an oriented fallback frame %#", async (stream, display, filter) => {
  fake.ffmpeg.readFile.mockResolvedValueOnce(probe(stream))
  const frame = await readFallbackFrame(file, signal)
  expect(frame.size).toEqual(display)
  expect(frame.blob.type).toBe("image/png")
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining(["0:0", filter, "frame.png"])
  )
  expect(fake.close).toHaveBeenCalledOnce()
})

it("closes the worker when the source has no decodable frame", async () => {
  fake.ffmpeg.readFile.mockResolvedValueOnce('{"streams":[]}')
  await expect(readFallbackFrame(file, signal)).rejects.toThrow(
    "Missing video track"
  )
  fake.ffmpeg.readFile.mockResolvedValueOnce(probe(size))
  fake.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(readFallbackFrame(file, signal)).rejects.toThrow(
    "Could not read a video frame"
  )
  expect(fake.close).toHaveBeenCalledTimes(2)
})

it.each([
  [0, "crop=202:360:219:0:exact=1"],
  [90, "transpose=clock,crop=202:640:79:0:exact=1"],
  [180, "hflip,vflip,crop=202:360:219:0:exact=1"],
  [270, "transpose=cclock,crop=202:640:79:0:exact=1"],
] as const)(
  "exports a spatial crop with rotation %s and optional audio",
  async (rotation, tail) => {
    const oriented = rotation % 180 === 0 ? size : { width: 360, height: 640 }
    const crop = centeredCrop(oriented, 202 / oriented.height)
    const blob = await exportCrop(file, size, rotation, crop, signal)
    expect(blob.type).toBe("video/mp4")
    expect(fake.ffmpeg.exec).toHaveBeenCalledWith(
      expect.arrayContaining([
        `scale=640:360,setsar=1,${tail}`,
        "0:0",
        "0:a:0?",
        "vfr",
        "aac",
        "cropped.mp4",
      ])
    )
    expect(fake.close).toHaveBeenCalledOnce()
  }
)

it("rejects a failed MP4 export and closes the worker", async () => {
  fake.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(
    exportCrop(file, size, 0, centeredCrop(size), signal)
  ).rejects.toThrow("Could not export the video")
  expect(fake.ffmpeg.readFile).not.toHaveBeenCalledWith("cropped.mp4", "binary")
  expect(fake.close).toHaveBeenCalledOnce()
})

it("uses the same default video track for a fallback frame and MP4 export", async () => {
  const portrait = { width: 360, height: 640 }
  const report = probe(size, {
    ...portrait,
    index: 3,
    disposition: { default: 1 },
  })
  fake.ffmpeg.readFile.mockImplementation(async (path: string) =>
    path === "source.json" ? report : Uint8Array.of(1, 2, 3)
  )
  expect((await readFallbackFrame(file, signal)).size).toEqual(portrait)
  await exportCrop(file, portrait, 0, centeredCrop(portrait), signal)
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    1,
    expect.arrayContaining(["0:3", "frame.png"])
  )
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    2,
    expect.arrayContaining(["0:3", "cropped.mp4"])
  )
})

it("enables native scrubbing only for a source with one video track", async () => {
  fake.getVideoTracks
    .mockResolvedValueOnce([{}])
    .mockResolvedValueOnce([{}, {}])
    .mockRejectedValueOnce(new Error("Unreadable container"))
  expect(await hasSingleVideoTrack(file)).toBe(true)
  expect(await hasSingleVideoTrack(file)).toBe(false)
  expect(await hasSingleVideoTrack(file)).toBe(false)
  expect(fake.dispose).toHaveBeenCalledTimes(3)
})
