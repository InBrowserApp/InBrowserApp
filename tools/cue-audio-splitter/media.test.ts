import { beforeEach, expect, it, vi } from "vitest"
import { openLocalMedia } from "@workspace/local-media"
import { probeAudio, splitAudio } from "./media"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))

const ffmpeg = {
  ffprobe: vi.fn(),
  exec: vi.fn(),
  readFile: vi.fn(),
  deleteFile: vi.fn(),
}
const close = vi.fn()
const file = new File([], "album.wav")
const controller = new AbortController()
const audio = {
  format: "wav",
  depth: 16,
  rate: 44100,
  samples: 147000,
} as const
const tracks = [
  { number: 1, frames: 0, start: 0, end: 44100, title: "First" },
  { number: 2, frames: 75, start: 44100, end: 147000 },
]

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(openLocalMedia).mockResolvedValue({
    ffmpeg: ffmpeg as never,
    input: "/input/source",
    inputs: ["/input/source"],
    close,
  })
})

it("reads the probe and shuts down FFmpeg", async () => {
  ffmpeg.ffprobe.mockResolvedValue(-1)
  ffmpeg.readFile.mockResolvedValue(
    JSON.stringify({
      format: { format_name: "wav" },
      streams: [
        {
          codec_name: "pcm_s16le",
          bits_per_sample: 16,
          sample_rate: "44100",
          duration_ts: 147000,
          time_base: "1/44100",
        },
      ],
    })
  )
  await expect(probeAudio(file, controller.signal)).resolves.toEqual(audio)
  expect(ffmpeg.readFile).toHaveBeenCalledWith("probe.json", "utf8")
  expect(close).toHaveBeenCalledOnce()
})

it("shuts down FFmpeg after an unreadable probe", async () => {
  ffmpeg.readFile.mockRejectedValue(new Error("read"))
  await expect(probeAudio(file, controller.signal)).rejects.toThrow("read")
  expect(close).toHaveBeenCalledOnce()
})

it("exports the tracks and clears each temporary output", async () => {
  ffmpeg.exec.mockResolvedValue(0)
  ffmpeg.readFile.mockResolvedValue(new Uint8Array([1, 2, 3]))
  const onTrack = vi.fn()
  const files = await splitAudio(
    file,
    audio,
    { tracks },
    tracks,
    controller.signal,
    onTrack
  )
  expect(files.map(({ name, size, type }) => [name, size, type])).toEqual([
    ["01 - First.wav", 3, "audio/wav"],
    ["02.wav", 3, "audio/wav"],
  ])
  expect(onTrack.mock.calls).toEqual([[1], [2]])
  expect(ffmpeg.deleteFile.mock.calls).toEqual([["track.wav"], ["track.wav"]])
  expect(close).toHaveBeenCalledOnce()
})

it("closes the worker if export fails or is cancelled", async () => {
  ffmpeg.exec.mockResolvedValue(1)
  await expect(
    splitAudio(file, audio, { tracks }, tracks, controller.signal, vi.fn())
  ).rejects.toThrow("Audio splitting failed")
  const canceled = new AbortController()
  canceled.abort()
  await expect(
    splitAudio(file, audio, { tracks }, tracks, canceled.signal, vi.fn())
  ).rejects.toMatchObject({ name: "AbortError" })
  expect(ffmpeg.exec).toHaveBeenCalledOnce()
  expect(close).toHaveBeenCalledTimes(2)
})
