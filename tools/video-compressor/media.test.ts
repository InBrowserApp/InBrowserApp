import { beforeEach, expect, it, vi } from "vitest"

import { compressVideo } from "./media"

const fake = vi.hoisted(() => ({
  ffmpeg: {
    ffprobe: vi.fn(),
    exec: vi.fn(),
    readFile: vi.fn(),
    deleteFile: vi.fn(),
  },
  close: vi.fn(),
}))

vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => ({ ...fake, input: "/input/source" }),
}))

const video = { codec_type: "video", codec_name: "h264", pix_fmt: "yuv420p" }
const audio = { codec_type: "audio", codec_name: "aac" }
const file = new File([new Uint8Array(2_000_000)], "recording.mp4")
const signal = new AbortController().signal

function source(streams: object[], duration = "10", brand?: string) {
  fake.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({
      streams,
      format: { duration, tags: { major_brand: brand } },
    })
  )
}

beforeEach(() => {
  vi.resetAllMocks()
  fake.ffmpeg.ffprobe.mockResolvedValue(-1)
  fake.ffmpeg.exec.mockResolvedValue(0)
})

it("copies an MP4 that already fits with compatible streams", async () => {
  source([video, audio], "10", "isom")
  const result = await compressVideo(file, 2_000_000, signal)
  expect(result).toEqual({
    status: "ready",
    blob: expect.any(Blob),
    unchanged: true,
  })
  expect(fake.ffmpeg.exec).not.toHaveBeenCalled()
  expect(fake.close).toHaveBeenCalledOnce()
})

it("does not treat a QuickTime container with an MP4 extension as a compatible MP4", async () => {
  source([video], "3", "qt  ")
  fake.ffmpeg.readFile.mockResolvedValueOnce(new Uint8Array(100))
  const result = await compressVideo(file, 3_000_000, signal)
  expect(result).toEqual({
    status: "ready",
    blob: expect.any(Blob),
    unchanged: false,
  })
  expect(fake.ffmpeg.exec).toHaveBeenLastCalledWith(
    expect.not.arrayContaining(["0:a:0"])
  )
})

it("lowers the video budget after a measured overshoot and keeps the audio", async () => {
  source([video, audio])
  fake.ffmpeg.readFile
    .mockResolvedValueOnce(new Uint8Array(1_100_000))
    .mockResolvedValueOnce(new Uint8Array(990_000))
  const result = await compressVideo(file, 1_000_000, signal)
  expect(result.status).toBe("ready")
  if (result.status === "ready") expect(result.blob.size).toBe(990_000)
  expect(fake.ffmpeg.exec).toHaveBeenCalledTimes(4)
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    1,
    expect.arrayContaining(["0:V:0", "-fps_mode", "vfr", "-pass", "1", "-an"])
  )
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    2,
    expect.arrayContaining(["0:a:0", "aac", "-fps_mode", "vfr", "2", "632000"])
  )
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    4,
    expect.arrayContaining(["497455"])
  )
  expect(fake.ffmpeg.deleteFile).toHaveBeenCalledOnce()
  expect(fake.close).toHaveBeenCalledOnce()
})

it("rejects a target that cannot hold a usable video and audio bitrate", async () => {
  source([video, audio])
  await expect(compressVideo(file, 10_000, signal)).resolves.toEqual({
    status: "tooSmall",
  })
  expect(fake.ffmpeg.exec).not.toHaveBeenCalled()
})

it("does not return an oversized video even if both attempts overshoot", async () => {
  source([video, audio], "3")
  fake.ffmpeg.readFile.mockResolvedValue(new Uint8Array(85_000))
  await expect(compressVideo(file, 80_000, signal)).resolves.toEqual({
    status: "tooSmall",
  })
  expect(fake.ffmpeg.exec).toHaveBeenCalledTimes(4)
  expect(fake.ffmpeg.exec).toHaveBeenLastCalledWith(
    expect.arrayContaining(["-ac", "1"])
  )
  expect(fake.close).toHaveBeenCalledOnce()
})

it("releases the worker if FFprobe produces no readable report", async () => {
  fake.ffmpeg.readFile.mockRejectedValueOnce(new Error("Missing probe"))
  await expect(compressVideo(file, 1_000_000, signal)).rejects.toThrow(
    "Missing probe"
  )
  expect(fake.close).toHaveBeenCalledOnce()
})

it("measures the duration of recorder output without decoding frames", async () => {
  source([{ ...video, codec_name: "vp8" }], "N/A")
  fake.ffmpeg.readFile
    .mockResolvedValueOnce(
      "out_time_us=500000\nout_time_us=3000000\nprogress=end\n"
    )
    .mockResolvedValueOnce(new Uint8Array(450_000))
  const result = await compressVideo(
    new File([new Uint8Array(600_000)], "capture.webm"),
    500_000,
    signal
  )
  expect(result.status).toBe("ready")
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    1,
    expect.arrayContaining(["copy", "-progress"])
  )
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    2,
    expect.arrayContaining(["1266666"])
  )
})

it("bases the initial bitrate on a smaller source when the target is generous", async () => {
  source([{ ...video, codec_name: "vp8" }], "3")
  fake.ffmpeg.readFile.mockResolvedValueOnce(new Uint8Array(80_000))
  const webm = new File([new Uint8Array(88_075)], "capture.webm")
  const result = await compressVideo(webm, 1_000_000, signal)
  expect(result.status).toBe("ready")
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    1,
    expect.arrayContaining(["-b:v", "223123"])
  )
})

it("reports failure if a packet scan cannot determine a duration", async () => {
  source([video], "0")
  fake.ffmpeg.readFile.mockResolvedValueOnce("out_time_us=N/A\nprogress=end\n")
  await expect(compressVideo(file, 1_000_000, signal)).rejects.toThrow(
    "Missing video duration"
  )
  expect(fake.close).toHaveBeenCalledOnce()
})

it.each([
  [
    0,
    0,
    { ...video, disposition: { attached_pic: 1 } },
    "10",
    "Missing video track",
  ],
  [1, 0, video, "10", "Could not analyze video"],
  [0, 1, video, "10", "Could not encode video"],
])(
  "releases the worker on probe and encoding errors %#",
  async (first, second, stream, duration, message) => {
    source([stream], duration)
    fake.ffmpeg.exec.mockResolvedValueOnce(first).mockResolvedValueOnce(second)
    await expect(compressVideo(file, 1_000_000, signal)).rejects.toThrow(
      message
    )
    expect(fake.close).toHaveBeenCalledOnce()
  }
)
