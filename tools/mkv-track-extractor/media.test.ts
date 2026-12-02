import { beforeEach, expect, it, vi } from "vitest"
import { extractTrack, readTracks } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  input: "/input/source",
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => worker,
}))

const file = new File([], "clip.mkv")
const signal = new AbortController().signal
const audio = ["aac", "mp3", "flac", "opus", "vorbis", "alac", undefined]
const subtitles = ["subrip", "ass", "ssa", "webvtt", "hdmv_pgs_subtitle"]
const report = {
  format: { format_name: "matroska,webm" },
  streams: [
    { index: 0, codec_type: "video", codec_name: "h264" },
    ...audio.map((codec, index) => ({
      index: index + 1,
      codec_type: "audio",
      codec_name: codec,
      tags: { language: "eng", title: "Soundtrack" },
    })),
    ...subtitles.map((codec, index) => ({
      index: index + 8,
      codec_type: "subtitle",
      codec_name: codec,
    })),
    { index: 13, codec_type: "attachment", codec_name: "ttf" },
  ],
}

beforeEach(() => {
  vi.resetAllMocks()
  worker.ffmpeg.ffprobe.mockResolvedValue(-1)
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockImplementation(async (name: string) =>
    name === "tracks.json" ? JSON.stringify(report) : Uint8Array.of(1, 2, 3)
  )
})

it("exposes audio and subtitles with their source tags and supported separate formats", async () => {
  const tracks = await readTracks(file, signal)
  expect(tracks.map(({ format }) => format)).toEqual([
    "m4a",
    "mp3",
    "flac",
    "opus",
    "ogg",
    "mka",
    undefined,
    "srt",
    "ass",
    "ass",
    "vtt",
    undefined,
  ])
  expect(tracks[0]).toMatchObject({
    index: 1,
    codec: "aac",
    language: "eng",
    title: "Soundtrack",
  })
  expect(worker.close).toHaveBeenCalledOnce()
})

it("rejects invalid files and closes the probe worker", async () => {
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({ ...report, format: { format_name: "mov,mp4" } })
  )
  await expect(readTracks(file, signal)).rejects.toThrow(
    "A Matroska video is required"
  )
  expect(worker.close).toHaveBeenCalledOnce()
})

it("copies only the selected audio or subtitle stream into its download format", async () => {
  const tracks = await readTracks(file, signal)
  const audio = await extractTrack(file, tracks[0]!, signal)
  const captions = await extractTrack(file, tracks[7]!, signal)
  expect(audio.type).toBe("audio/mp4")
  expect(captions.type).toBe("text/plain;charset=utf-8")
  expect(worker.ffmpeg.exec).toHaveBeenNthCalledWith(1, [
    "-abort_on",
    "empty_output",
    "-i",
    "/input/source",
    "-map",
    "0:1",
    "-c",
    "copy",
    "-map_chapters",
    "-1",
    "-f",
    "ipod",
    "track.m4a",
  ])
  expect(worker.ffmpeg.exec).toHaveBeenNthCalledWith(
    2,
    expect.arrayContaining(["0:8", "srt", "track.srt"])
  )
  expect(worker.close).toHaveBeenCalledTimes(3)
})

it("reports an unsupported or empty track without offering a partial file", async () => {
  const tracks = await readTracks(file, signal)
  await expect(extractTrack(file, tracks.at(-1)!, signal)).rejects.toThrow(
    "Unsupported track format"
  )
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(extractTrack(file, tracks[0]!, signal)).rejects.toThrow(
    "Could not extract this MKV track"
  )
  expect(worker.ffmpeg.readFile).not.toHaveBeenCalledWith("track.m4a", "binary")
  expect(worker.close).toHaveBeenCalledTimes(2)
})
