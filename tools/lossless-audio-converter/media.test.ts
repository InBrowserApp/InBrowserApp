import { beforeEach, expect, it, vi } from "vitest"

import { openLosslessAudio } from "./media"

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

const file = new File([], "recording.wav")
const signal = new AbortController().signal

beforeEach(() => {
  vi.resetAllMocks()
  fake.ffmpeg.ffprobe.mockResolvedValue(-1)
  fake.ffmpeg.exec.mockResolvedValue(0)
  fake.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({
      format: { format_name: "wav" },
      streams: [
        {
          codec_name: "pcm_s24le",
          bits_per_sample: 24,
          sample_rate: "44100",
          channels: 2,
        },
      ],
    })
  )
})

it("returns source details even if FFprobe exits with its WASM default code, then exports with matching precision", async () => {
  const source = await openLosslessAudio(file, signal)
  expect(source?.info).toEqual({
    format: "wav",
    bitDepth: 24,
    sampleRate: 44100,
    channels: 2,
  })
  fake.ffmpeg.readFile.mockResolvedValueOnce(Uint8Array.of(1, 2, 3))
  const output = await source!.convert("alac")
  expect(output.type).toBe("audio/mp4")
  expect(output.size).toBe(3)
  expect(fake.ffmpeg.exec).toHaveBeenCalledOnce()
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith([
    "-i",
    "/input/source",
    "-map",
    "0:a:0",
    "-c:a",
    "alac",
    "-sample_fmt",
    "s32p",
    "audio.m4a",
  ])
  expect(fake.ffmpeg.deleteFile).toHaveBeenCalledWith("audio.m4a")
})

it("closes the worker for unsupported files", async () => {
  fake.ffmpeg.readFile.mockReset().mockResolvedValue("{}")
  await expect(openLosslessAudio(file, signal)).resolves.toBeNull()
  expect(fake.close).toHaveBeenCalledOnce()
})

it("closes the worker on a read failure and surfaces conversion failures separately", async () => {
  fake.ffmpeg.ffprobe.mockRejectedValueOnce(new Error("Read failed"))
  await expect(openLosslessAudio(file, signal)).rejects.toThrow("Read failed")
  expect(fake.close).toHaveBeenCalledOnce()
  const source = await openLosslessAudio(file, signal)
  fake.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(source!.convert("flac")).rejects.toThrow(
    "Audio conversion failed"
  )
  expect(fake.close).toHaveBeenCalledOnce()
})
