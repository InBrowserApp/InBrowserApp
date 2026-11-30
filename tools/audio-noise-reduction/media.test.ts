import { beforeEach, expect, it, vi } from "vitest"

import { reduceNoise } from "./media"

const fake = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => ({ ...fake, input: "/input/source" }),
}))

const file = new File([], "voice.wav")
const signal = new AbortController().signal

beforeEach(() => {
  vi.resetAllMocks()
  fake.ffmpeg.ffprobe.mockResolvedValue(-1)
  fake.ffmpeg.exec.mockResolvedValue(0)
})

it("uses the actual sample rate for filtering and releases the worker", async () => {
  fake.ffmpeg.readFile
    .mockResolvedValueOnce('{"streams":[{"sample_rate":"48000"}]}')
    .mockResolvedValueOnce(Uint8Array.of(1, 2, 3))
  const result = await reduceNoise(file, "medium", signal)
  expect(result.type).toBe("audio/wav")
  expect(result.size).toBe(3)
  expect(fake.ffmpeg.exec).toHaveBeenCalledWith([
    "-i",
    "/input/source",
    "-map",
    "0:a:0",
    "-af",
    "apad=pad_len=1200,afftdn=nr=12:nf=-35,atrim=start_sample=1200,asetpts=PTS-STARTPTS",
    "-c:a",
    "pcm_s16le",
    "cleaned.wav",
  ])
  expect(fake.close).toHaveBeenCalledOnce()
})

it.each([
  ["{}", "Missing audio sample rate"],
  ['{"streams":[{}]}', "Missing audio sample rate"],
  ['{"streams":[{"sample_rate":"0"}]}', "Missing audio sample rate"],
  ['{"streams":[{"sample_rate":"48000"}]}', "Audio filtering failed"],
])("releases the worker if the probe or filter fails", async (probe, error) => {
  fake.ffmpeg.readFile.mockResolvedValueOnce(probe)
  fake.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(reduceNoise(file, "strong", signal)).rejects.toThrow(error)
  expect(fake.close).toHaveBeenCalledOnce()
})
