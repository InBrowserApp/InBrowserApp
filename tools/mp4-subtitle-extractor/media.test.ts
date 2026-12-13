import { beforeEach, expect, it, vi } from "vitest"
import { openVideo } from "./media"
import { openLocalMedia } from "@workspace/local-media"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))
const file = new File(["video"], "lesson.mp4")
const signal = new AbortController().signal
const ffmpeg = { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() }
const media = { ffmpeg, input: "/input/source", close: vi.fn() }
const video = { codec_type: "video", index: 0 }
const sub = { codec_type: "subtitle", codec_name: "mov_text", index: 4 }
const report = (streams: unknown[], format = "mov,mp4,m4a") =>
  JSON.stringify({ format: { format_name: format }, streams })
const srt =
  "1\n00:00:01,250 --> 00:00:03,400\nOne.\r\nTwo.\n\n2\n00:00:05,000 --> 00:00:07,100\n三。\r\n四。\n"
const vtt =
  "WEBVTT\n\n00:00:01.250 --> 00:00:03.400\nOne.\nTwo.\n\n00:00:05.000 --> 00:00:07.100\n三。\n四。\n"

beforeEach(() => {
  vi.resetAllMocks()
  vi.mocked(openLocalMedia).mockResolvedValue(
    media as unknown as Awaited<ReturnType<typeof openLocalMedia>>
  )
  ffmpeg.ffprobe.mockResolvedValue(-1)
  ffmpeg.exec.mockResolvedValue(0)
})
it("uses the actual stream index for both timed outputs and labels only supported tracks", async () => {
  ffmpeg.readFile
    .mockResolvedValueOnce(
      report([
        video,
        { codec_type: "data", codec_tag_string: "stpp", index: 2 },
        { ...sub, tags: { language: "und", handler_name: "SubtitleHandler" } },
        { ...sub, index: 6, tags: { language: "zho", title: "Mandarin" } },
      ])
    )
    .mockResolvedValueOnce(srt)
  const session = await openVideo(file, signal)
  if (typeof session === "string") throw Error(session)
  expect(session.partial).toBe(true)
  expect(session.tracks).toEqual([
    { index: 4, number: 2 },
    { index: 6, number: 3, language: "zho", title: "Mandarin" },
  ])
  expect(await session.extract(session.tracks[1]!)).toEqual({
    count: 2,
    srt: "1\n00:00:01,250 --> 00:00:03,400\nOne.\nTwo.\n\n2\n00:00:05,000 --> 00:00:07,100\n三。\n四。\n",
    vtt,
  })
  const [args] = ffmpeg.exec.mock.calls[0]!
  expect(args[args.indexOf("-map") + 1]).toBe("0:6")
  expect(args).toEqual(
    expect.arrayContaining([
      "-i",
      media.input,
      "-xerror",
      "-abort_on",
      "empty_output",
      "srt",
    ])
  )
  expect(media.close).not.toHaveBeenCalled()
})
it.each([
  [report([video]), "empty"],
  [
    report([video, { codec_type: "subtitle", codec_name: "dvd_subtitle" }]),
    "unsupported",
  ],
  [report([{ ...video, disposition: { attached_pic: 1 } }, sub]), "invalid"],
  [report([video, sub], "matroska"), "invalid"],
  ["bad json", "invalid"],
])("closes any unusable source (%s)", async (json, error) => {
  ffmpeg.readFile.mockResolvedValueOnce(json)
  expect(await openVideo(file, signal)).toBe(error)
  expect(media.close).toHaveBeenCalledOnce()
})
it("never offers an empty, partial or stale download after failure", async () => {
  ffmpeg.readFile
    .mockResolvedValueOnce(report([video, sub]))
    .mockResolvedValueOnce("")
    .mockResolvedValueOnce("1\n00:00:01,000 --> 00:00:02,000\n<i>   </i>\n")
    .mockResolvedValueOnce(srt.replace("03,400", "01,250"))
  const session = await openVideo(file, signal)
  if (typeof session === "string") throw Error(session)
  ffmpeg.exec.mockResolvedValueOnce(1)
  const run = () => session.extract(session.tracks[0]!)
  await expect(run()).rejects.toThrow("decode")
  await expect(run()).rejects.toThrow("timed text")
  await expect(run()).rejects.toThrow("timed text")
  await expect(run()).rejects.toThrow("timing")
})
it("keeps multiline text in one cue and escapes literal WebVTT markup without losing basic styles", async () => {
  ffmpeg.readFile
    .mockResolvedValueOnce(report([video, sub]))
    .mockResolvedValueOnce(
      srt
        .replace("One.\r\nTwo.", "<b> </b>")
        .replace("三。\r\n四。", "<i>Hello</i>\n\n<applause> & a --> b")
    )
  const videoFile = await openVideo(file, signal)
  if (typeof videoFile === "string") throw Error(videoFile)
  const {
    count,
    srt: subtitle,
    vtt: web,
  } = await videoFile.extract(videoFile.tracks[0]!)
  expect(count).toBe(1)
  expect(subtitle).toBe(
    "1\n00:00:05,000 --> 00:00:07,100\n<i>Hello</i>\n<applause> & a --> b\n"
  )
  expect(web).toBe(
    "WEBVTT\n\n00:00:05.000 --> 00:00:07.100\n<i>Hello</i>\n&lt;applause&gt; &amp; a --&gt; b\n"
  )
})
