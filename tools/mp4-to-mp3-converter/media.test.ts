import { beforeEach, expect, it, vi } from "vitest"

import { convertMp4ToMp3 } from "./media"

const fake = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => ({ ...fake, input: "/input/source" }),
}))

const file = new File([], "clip.mp4")
const signal = new AbortController().signal
const original = { index: 1, codec_name: "aac", channels: 2 }

function probe(streams: object[], format = "mov,mp4,m4a,3gp,3g2,mj2") {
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

it("encodes the marked default audio track at 192 kbps", async () => {
  probe([original, { ...original, index: 3, disposition: { default: 1 } }])
  const result = await convertMp4ToMp3(file, signal)
  expect(result.status).toBe("ready")
  if (result.status === "ready") {
    expect(result.blob.type).toBe("audio/mpeg")
    expect(result.blob.size).toBe(3)
  }
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith([
    "-abort_on",
    "empty_output",
    "-i",
    "/input/source",
    "-map",
    "0:3",
    "-c:a",
    "libmp3lame",
    "-b:a",
    "192k",
    "audio.mp3",
  ])
  expect(fake.close).toHaveBeenCalledOnce()
})

it("falls back to the first track and downmixes surround audio to stereo", async () => {
  probe([
    { ...original, channels: 6 },
    { ...original, index: 3 },
  ])
  await convertMp4ToMp3(file, signal)
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining(["0:1", "-ac", "2"])
  )
})

it("copies an existing MP3 track", async () => {
  probe([{ ...original, codec_name: "mp3" }])
  await convertMp4ToMp3(file, signal)
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith([
    "-abort_on",
    "empty_output",
    "-i",
    "/input/source",
    "-map",
    "0:1",
    "-c:a",
    "copy",
    "audio.mp3",
  ])
})

it("reports that a silent MP4 has no audio without encoding", async () => {
  probe([])
  await expect(convertMp4ToMp3(file, signal)).resolves.toEqual({
    status: "noAudio",
  })
  expect(fake.ffmpeg.exec).not.toHaveBeenCalled()
  expect(fake.close).toHaveBeenCalledOnce()
})

it("rejects an unrelated container before encoding", async () => {
  probe([original], "matroska,webm")
  await expect(convertMp4ToMp3(file, signal)).rejects.toThrow(
    "Could not read MP4"
  )
  expect(fake.ffmpeg.exec).not.toHaveBeenCalled()
  expect(fake.close).toHaveBeenCalledOnce()
})

it("closes the worker on an encoding failure", async () => {
  probe([{ ...original, channels: undefined }])
  fake.ffmpeg.exec.mockResolvedValue(1)
  await expect(convertMp4ToMp3(file, signal)).rejects.toThrow(
    "Could not write MP3"
  )
  expect(fake.close).toHaveBeenCalledOnce()
})
