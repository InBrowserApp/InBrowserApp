import { beforeEach, expect, it, vi } from "vitest"
import { initialBox, mosaicRegion } from "./geometry"
import { pixelateVideo, readFrame } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  input: "/input/source",
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => worker,
}))

const file = new File([], "clip.mp4")
const size = { width: 640, height: 360 }
const signal = new AbortController().signal

beforeEach(() => {
  vi.resetAllMocks()
  worker.ffmpeg.ffprobe.mockResolvedValue(-1)
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockImplementation(async (name: string) => {
    if (name === "source.json") {
      return JSON.stringify({
        streams: [
          { index: 0, ...size },
          {
            index: 2,
            ...size,
            time_base: "1/30000",
            disposition: { default: 1 },
          },
        ],
      })
    }
    if (name === "audio.json") {
      return JSON.stringify({
        streams: [{ index: 1 }, { index: 3, disposition: { default: 1 } }],
      })
    }
    return Uint8Array.of(1, 2, 3)
  })
})

it("covers the full box when the chosen boundary intersects the chroma grid", () => {
  expect(
    mosaicRegion(
      { unit: "%", x: 1.1, y: 2.2, width: 50.2, height: 38.4 },
      size,
      48
    )
  ).toEqual({ x: 6, y: 6, width: 324, height: 142, columns: 7, rows: 3 })
  expect(
    mosaicRegion(
      { unit: "%", x: 99.9, y: 99.9, width: 0.1, height: 0.1 },
      size,
      128
    )
  ).toEqual({ x: 638, y: 358, width: 2, height: 2, columns: 1, rows: 1 })
})

it("preserves displayed size, overlays the rectangle and keeps default audio", async () => {
  const blob = await pixelateVideo(file, size, initialBox, 32, signal)
  expect(blob.type).toBe("video/mp4")
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "[0:2]scale=640:360,setsar=1,split[base][area];[area]crop=320:144:160:108:exact=1,scale=10:5:flags=area,scale=320:144:flags=neighbor[tiles];[base][tiles]overlay=160:108:shortest=1[out]",
      "[out]",
      "0:3",
      "libx264",
      "-enc_time_base",
      "1/30000",
      "aac",
      "vfr",
      "mosaic.mp4",
    ])
  )
  expect(worker.ffmpeg.exec.mock.calls[0]![0]).toEqual(
    expect.arrayContaining(["-bf", "0"])
  )
  expect(worker.close).toHaveBeenCalledOnce()
})

it.each([
  [{ streams: [{ index: 1 }, { index: 3 }] }, "0:1"],
  [{ streams: [] }, undefined],
])(
  "selects first audio when present without a default %#",
  async (report, expected) => {
    worker.ffmpeg.readFile.mockImplementationOnce(async () =>
      JSON.stringify({ streams: [{ index: 0, ...size }] })
    )
    worker.ffmpeg.readFile.mockResolvedValueOnce(JSON.stringify(report))
    await pixelateVideo(file, size, initialBox, 32, signal)
    const args = worker.ffmpeg.exec.mock.calls[0]![0]
    if (expected) expect(args).toContain(expected)
    else expect(args).not.toContain("-c:a")
  }
)

it("reads an oriented still using the same primary video selection", async () => {
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({
      streams: [{ index: 2, ...size, side_data_list: [{ rotation: 90 }] }],
    })
  )
  const preview = await readFrame(file, signal)
  expect(preview.size).toEqual({ width: 360, height: 640 })
  expect(preview.blob.type).toBe("image/png")
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining(["0:2", "scale=360:640,setsar=1", "frame.png"])
  )
  expect(worker.close).toHaveBeenCalledOnce()
})

it("closes the worker when rendering or source detection fails", async () => {
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(
    pixelateVideo(file, size, initialBox, 32, signal)
  ).rejects.toThrow("Could not export the mosaic")
  worker.ffmpeg.readFile.mockResolvedValueOnce('{"streams":[]}')
  await expect(readFrame(file, signal)).rejects.toThrow("Missing video track")
  expect(worker.close).toHaveBeenCalledTimes(2)
})
