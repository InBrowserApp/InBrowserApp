import { beforeEach, expect, it, vi } from "vitest"

import { convertMov } from "./media"

const fake = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => ({ ...fake, input: "/input/source" }),
}))

const mov = "mov,mp4,m4a,3gp,3g2,mj2"
const video = { codec_type: "video", codec_name: "h264", pix_fmt: "yuv420p" }
const aac = { codec_type: "audio", codec_name: "aac" }
const pcm = { codec_type: "audio", codec_name: "pcm_s16le" }
const file = new File([], "clip.mov")
const signal = new AbortController().signal

function probe(streams: object[], format = mov) {
  fake.ffmpeg.readFile
    .mockResolvedValueOnce(
      JSON.stringify({ streams, format: { format_name: format } })
    )
    .mockResolvedValueOnce(Uint8Array.of(1, 2, 3))
}

beforeEach(() => {
  vi.resetAllMocks()
  fake.ffmpeg.ffprobe.mockResolvedValue(-1)
  fake.ffmpeg.exec.mockResolvedValue(0)
})

it("copies compatible H.264 video and AAC audio into MP4", async () => {
  probe([video, aac])
  const result = await convertMov(file, signal)
  expect(result.videoCopied).toBe(true)
  expect(result.blob.type).toBe("video/mp4")
  expect(result.blob.size).toBe(3)
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith([
    "-i",
    "/input/source",
    "-map",
    "0:V:0",
    "-map",
    "0:a?",
    "-c:v",
    "copy",
    "-c:a",
    "copy",
    "-movflags",
    "+faststart",
    "converted.mp4",
  ])
  expect(fake.close).toHaveBeenCalledOnce()
})

it("copies HEVC without overriding its sample entry, including a silent clip", async () => {
  probe([{ ...video, codec_name: "hevc", pix_fmt: "yuv420p10le" }])
  expect((await convertMov(file, signal)).videoCopied).toBe(true)
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining(["-c:v", "copy"])
  )
  expect(fake.ffmpeg.exec.mock.calls[0]![0]).not.toContain("-tag:v")
})

it("encodes editing codecs while keeping compatible audio streams", async () => {
  probe([
    { ...video, codec_name: "mjpeg", disposition: { attached_pic: 1 } },
    { ...video, codec_name: "prores" },
    aac,
    pcm,
    aac,
  ])
  expect((await convertMov(file, signal)).videoCopied).toBe(false)
  const args = fake.ffmpeg.exec.mock.calls[0]![0]
  expect(args).toEqual(
    expect.arrayContaining(["libx264", "yuv420p", "vfr", "-c:a:1", "aac"])
  )
  expect(args).not.toContain("-c:a:0")
  expect(args).not.toContain("-c:a:2")
})

it.each([
  ["matroska,webm", [video]],
  [mov, [aac]],
])(
  "rejects files outside the supported video family (%s)",
  async (format, streams) => {
    probe(streams, format)
    await expect(convertMov(file, signal)).rejects.toThrow(
      "Missing QuickTime video"
    )
    expect(fake.ffmpeg.exec).not.toHaveBeenCalled()
    expect(fake.close).toHaveBeenCalledOnce()
  }
)

it("closes the worker when the muxer fails", async () => {
  probe([video, pcm])
  fake.ffmpeg.exec.mockResolvedValue(1)
  await expect(convertMov(file, signal)).rejects.toThrow("Could not write MP4")
  expect(fake.close).toHaveBeenCalledOnce()
})
