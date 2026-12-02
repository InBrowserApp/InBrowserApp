import { beforeEach, expect, it, vi } from "vitest"
import { cleanVideo, readMetadata } from "./media"
import type { VideoMetadata } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  input: "/input/source",
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => worker,
}))

const signal = new AbortController().signal
const formatName = "mov,mp4,m4a,3gp,3g2,mj2"
const file = new File(["\0\0\0\0ftypqt  "], "camera.mov")
const report = {
  format: {
    format_name: formatName,
    tags: {
      major_brand: "isom",
      title: "Video title",
      creation_time: "2026-10-16T07:40:22Z",
      "com.apple.quicktime.creationdate": "2026-10-16T15:40:22+08:00",
      "com.apple.quicktime.location.ISO6709": "+12.3456-065.4321/",
      "location-eng": "+12.3456-065.4321/",
      "com.android.manufacturer": "Example Camera",
      "com.apple.quicktime.model": "Model 3",
      comment: "note",
      editor_private: "Project details",
      empty_field: " ",
    },
  },
  streams: [
    {
      index: 0,
      codec_type: "video",
      tags: {
        vendor_id: "FFMP",
        handler_name: "VideoHandler",
        creation_time: "2026-10-16T07:40:22.000Z",
      },
    },
    { index: 1, codec_type: "data", tags: { timecode: "01:02:03:04" } },
    {
      index: 2,
      codec_type: "audio",
      tags: { language: "spa", handler_name: "Spanish interview" },
    },
    { index: 3, codec_type: "subtitle", tags: { language: "eng" } },
    { index: 4, codec_type: "video", disposition: { attached_pic: 1 } },
  ],
  chapters: [{ id: 0 }],
}

beforeEach(() => {
  vi.resetAllMocks()
  worker.ffmpeg.ffprobe.mockResolvedValue(-1)
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockImplementation(async (path: string) =>
    path === "metadata.json" ? JSON.stringify(report) : Uint8Array.of(1, 2, 3)
  )
})

it("reads meaningful tags, deduplicates dates and keeps the real format over editable tags", async () => {
  const metadata = await readMetadata(file, signal)
  expect(metadata).toMatchObject({
    format: "mov",
    chapters: 1,
    extraTracks: 2,
    tracks: [
      { index: 0 },
      { index: 2, language: "spa" },
      { index: 3, language: "eng" },
    ],
  })
  expect(metadata.tags.map(({ label, key }) => label ?? key)).toEqual([
    "location",
    "date",
    "deviceMake",
    "deviceModel",
    "title",
    "comment",
    "trackName",
    "editor_private",
    "timecode",
  ])
  expect(metadata.tags[1]?.value).toBe("2026-10-16T15:40:22+08:00")
  expect(worker.close).toHaveBeenCalledOnce()
})

it.each([
  ["legacy.MOV", "", "isom", "mov"],
  ["untitled", "", "qt  ", "mov"],
  ["renamed.mov", "ftypisom", "qt  ", "mp4"],
  ["clip.mp4", "", "isom", "mp4"],
] as const)(
  "selects the correct output container for %s",
  async (name, signature, major_brand, expected) => {
    worker.ffmpeg.readFile.mockResolvedValueOnce(
      JSON.stringify({
        ...report,
        format: { format_name: formatName, tags: { major_brand } },
      })
    )
    const video = new File(["\0\0\0\0", signature], name)
    expect((await readMetadata(video, signal)).format).toBe(expected)
  }
)

it("rejects non-MP4/MOV containers and files with cover art but no video", async () => {
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({ ...report, format: { format_name: "matroska,webm" } })
  )
  await expect(readMetadata(file, signal)).rejects.toThrow(
    "An MP4 or MOV video track is required"
  )
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({ ...report, streams: report.streams.slice(1) })
  )
  await expect(readMetadata(file, signal)).rejects.toThrow(
    "An MP4 or MOV video track is required"
  )
  expect(worker.close).toHaveBeenCalledTimes(2)
})

it("copies picture, audio and subtitles with preserved languages and disables descriptive tags", async () => {
  const metadata = await readMetadata(file, signal)
  const blob = await cleanVideo(file, metadata, signal)
  expect(blob.type).toBe("video/quicktime")
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith([
    "-abort_on",
    "empty_output_stream",
    "-i",
    "/input/source",
    "-map",
    "0:0",
    "-map",
    "0:2",
    "-map",
    "0:3",
    "-c",
    "copy",
    "-strict",
    "experimental",
    "-map_metadata",
    "-1",
    "-map_metadata:s",
    "-1",
    "-map_chapters",
    "-1",
    "-write_tmcd",
    "0",
    "-fflags",
    "+bitexact",
    "-metadata:s:1",
    "language=spa",
    "-metadata:s:2",
    "language=eng",
    "-movflags",
    "+faststart",
    "cleaned.mov",
  ])
  expect(worker.close).toHaveBeenCalledTimes(2)
})

it("uses the MP4 MIME type and closes after failed exports", async () => {
  const metadata: VideoMetadata = {
    format: "mp4",
    tags: [],
    tracks: [{ index: 0 }],
    chapters: 0,
    extraTracks: 0,
  }
  expect((await cleanVideo(file, metadata, signal)).type).toBe("video/mp4")
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(cleanVideo(file, metadata, signal)).rejects.toThrow(
    "Could not remove video metadata"
  )
  expect(worker.close).toHaveBeenCalledTimes(2)
})
