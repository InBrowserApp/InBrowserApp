import { beforeEach, expect, it, vi } from "vitest"
import { watermarkPlacement } from "./geometry"
import { readFrame, watermarkVideo } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  input: "/input/source",
  inputs: ["/input/source", "/input/source-1"],
  close: vi.fn(),
}))
const open = vi.hoisted(() => vi.fn(async () => worker))
vi.mock("@workspace/local-media", () => ({ openLocalMedia: open }))

const size = { width: 640, height: 360 }
const file = new File([], "clip.mov")
const logo = new File([], "logo.png", { type: "image/png" })
const signal = new AbortController().signal

beforeEach(() => {
  vi.clearAllMocks()
  worker.ffmpeg.ffprobe.mockResolvedValue(-1)
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockImplementation(async (name: string) => {
    if (name === "source.json") {
      return JSON.stringify({
        streams: [{ index: 2, ...size, time_base: "1/1000" }],
      })
    }
    if (name === "audio.json") {
      return JSON.stringify({
        streams: [{ index: 1 }, { index: 4, disposition: { default: 1 } }],
      })
    }
    return Uint8Array.of(1, 2, 3)
  })
})

it.each([
  ["topLeft", 10, 10],
  ["topRight", 450, 10],
  ["center", 230, 124],
  ["bottomLeft", 10, 238],
  ["bottomRight", 450, 238],
] as const)(
  "places an image at %s with even chroma coordinates",
  (position, x, y) => {
    expect(
      watermarkPlacement(size, { width: 160, height: 100 }, position, 50)
    ).toEqual({
      width: 180,
      height: 112,
      x,
      y,
    })
  }
)

it("scales from the short frame side and keeps a tiny logo in the frame", () => {
  expect(
    watermarkPlacement(
      { width: 360, height: 640 },
      { width: 80, height: 200 },
      "bottomRight",
      50
    )
  ).toEqual({
    width: 72,
    height: 180,
    x: 278,
    y: 450,
  })
  expect(
    watermarkPlacement(
      { width: 2, height: 2 },
      { width: 1, height: 250 },
      "center",
      5
    )
  ).toEqual({
    width: 2,
    height: 2,
    x: 0,
    y: 0,
  })
})

it("composites a single alpha image across the video and keeps the default soundtrack", async () => {
  const mark = watermarkPlacement(
    size,
    { width: 160, height: 100 },
    "topRight",
    50
  )
  const result = await watermarkVideo(file, logo, size, mark, 60, signal)
  expect(result.type).toBe("video/mp4")
  expect(open).toHaveBeenCalledWith([file, logo], signal)
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "/input/source-1",
      "[0:2]scale=640:360,setsar=1[base];[1:v]format=rgba,scale=180:112:flags=lanczos,colorchannelmixer=aa=0.6[logo];[base][logo]overlay=450:10[out]",
      "[out]",
      "libx264",
      "-bf",
      "0",
      "-enc_time_base",
      "1/1000",
      "vfr",
      "0:4",
      "aac",
      "watermarked.mp4",
    ])
  )
  expect(worker.close).toHaveBeenCalledOnce()
})

it("reads a preview with the same video track and closes the engine after an export error", async () => {
  expect(await readFrame(file, signal)).toEqual({
    size,
    blob: expect.objectContaining({ type: "image/png" }),
  })
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining(["0:2", "frame.png"])
  )
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(
    watermarkVideo(file, logo, size, { ...size, x: 0, y: 0 }, 100, signal)
  ).rejects.toThrow("Could not export the watermarked video")
  expect(worker.close).toHaveBeenCalledTimes(2)
})
