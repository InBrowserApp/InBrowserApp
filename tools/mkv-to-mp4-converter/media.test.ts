import { beforeEach, expect, it, vi } from "vitest"
import { readTrackPlan, remuxMkv } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  input: "/input/source",
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => worker,
}))

const file = new File([], "recording.mkv")
const signal = new AbortController().signal
const source = {
  format: { format_name: "matroska,webm" },
  streams: [
    { index: 0, codec_type: "video", codec_name: "h264" },
    {
      index: 1,
      codec_type: "audio",
      codec_name: "aac",
      tags: { language: "ENG", title: "Desktop audio" },
    },
    {
      index: 2,
      codec_type: "subtitle",
      codec_name: "subrip",
      tags: { language: "jpn" },
    },
    {
      index: 3,
      codec_type: "audio",
      codec_name: "opus",
      tags: { title: "Mic", language: "pt-BR" },
    },
    { index: 4, codec_type: "audio", codec_name: "flac" },
    { index: 5, codec_type: "attachment", codec_name: "ttf" },
    {
      index: 6,
      codec_type: "video",
      codec_name: "mjpeg",
      disposition: { attached_pic: 1 },
    },
  ],
}

beforeEach(() => {
  vi.resetAllMocks()
  worker.ffmpeg.ffprobe.mockResolvedValue(-1)
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockImplementation(async (name: string) => {
    if (name === "tracks.json") return JSON.stringify(source)
    if (name === "output-picture.csv") return "150\n"
    return Uint8Array.of(1, 2, 3)
  })
})

it("lists every copied track and keeps captions, cover art and unsupported audio separate", async () => {
  const plan = await readTrackPlan(file, signal)
  expect(plan.included.map(({ index }) => index)).toEqual([0, 1, 3])
  expect(plan.included[1]).toEqual({
    index: 1,
    kind: "audio",
    codec: "aac",
    language: "ENG",
    title: "Desktop audio",
  })
  expect(plan.excluded.map(({ index, kind }) => [index, kind])).toEqual([
    [2, "subtitle"],
    [4, "audio"],
    [5, "other"],
    [6, "other"],
  ])
  expect(worker.close).toHaveBeenCalledOnce()
})

it("offers no export for audio-only or incompatible video and rejects another container", async () => {
  const badVideo = {
    ...source,
    streams: source.streams.map((stream) =>
      stream.index === 0 ? { ...stream, codec_name: "vp8" } : stream
    ),
  }
  worker.ffmpeg.readFile.mockResolvedValueOnce(JSON.stringify(badVideo))
  const plan = await readTrackPlan(file, signal)
  expect(plan.included).toEqual([])
  expect(plan.excluded.map(({ index }) => index)).toEqual([0, 1, 2, 3, 4, 5, 6])
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({ ...source, format: { format_name: "mov,mp4" } })
  )
  await expect(readTrackPlan(file, signal)).rejects.toThrow(
    "A Matroska video is required"
  )
  expect(worker.close).toHaveBeenCalledTimes(2)
})

it("writes only the advertised tracks using stream copy and closes after a failure", async () => {
  const plan = await readTrackPlan(file, signal)
  const result = await remuxMkv(file, plan, signal)
  expect(result.type).toBe("video/mp4")
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith([
    "-abort_on",
    "empty_output",
    "-i",
    "/input/source",
    "-map",
    "0:0",
    "-map",
    "0:1",
    "-map",
    "0:3",
    "-c",
    "copy",
    "-copytb",
    "1",
    "-metadata:s:1",
    "handler_name=Desktop audio",
    "-metadata:s:1",
    "language=eng",
    "-metadata:s:2",
    "handler_name=Mic · pt-BR",
    "-movflags",
    "+faststart",
    "video.mp4",
  ])
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(remuxMkv(file, plan, signal)).rejects.toThrow(
    "Could not remux the video to MP4"
  )
  expect(worker.close).toHaveBeenCalledTimes(3)
})

it("rejects an audio-only result when the input picture track is empty", async () => {
  const plan = await readTrackPlan(file, signal)
  worker.ffmpeg.readFile.mockResolvedValueOnce("")
  await expect(remuxMkv(file, plan, signal)).rejects.toThrow(
    "No video frames in the MP4"
  )
  expect(worker.ffmpeg.readFile).not.toHaveBeenCalledWith("video.mp4", "binary")
  expect(worker.close).toHaveBeenCalledTimes(2)
})
