import { beforeEach, expect, it, vi } from "vitest"
import { changeSpeed } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  input: "/input/source",
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => worker,
}))

const file = new File([], "clip.mov")
const signal = new AbortController().signal
const video = {
  index: 0,
  codec_type: "video",
  avg_frame_rate: "30/1",
  r_frame_rate: "30/1",
}
const audio = { index: 1, codec_type: "audio" }

function tracks(...streams: object[]) {
  worker.ffmpeg.readFile.mockResolvedValueOnce(JSON.stringify({ streams }))
}

beforeEach(() => {
  vi.resetAllMocks()
  worker.ffmpeg.ffprobe.mockResolvedValue(-1)
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockResolvedValue(Uint8Array.of(1, 2, 3))
})

it.each([
  [0.25, "7.500000", "atempo=0.5,atempo=0.5"],
  [0.75, "22.500000", "atempo=0.75"],
  [4, "60.000000", "atempo=2,atempo=2"],
] as const)(
  "scales video timestamps and audio tempo at %s×",
  async (speed, fps, audioFilter) => {
    tracks(video, audio)
    const result = await changeSpeed(file, speed, signal)
    expect(result.type).toBe("video/mp4")
    expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
      expect.arrayContaining([
        "0:0",
        "0:1",
        "libx264",
        "aac",
        "speed.mp4",
        `settb=AVTB,setpts=PTS/${speed},fps=${fps}:eof_action=pass,pad=ceil(iw/2)*2:ceil(ih/2)*2`,
        `aresample=async=1:first_pts=0,${audioFilter}`,
      ])
    )
    expect(worker.close).toHaveBeenCalledOnce()
  }
)

it("edits the default video and audio tracks and skips cover images", async () => {
  tracks(
    { ...video, disposition: { attached_pic: 1, default: 1 } },
    { ...video, index: 1 },
    {
      ...video,
      index: 2,
      avg_frame_rate: "1/1",
      r_frame_rate: "24/1",
      disposition: { default: 1 },
    },
    { ...audio, index: 3 },
    { ...audio, index: 4, disposition: { default: 1 } }
  )
  await changeSpeed(file, 2, signal)
  const args = worker.ffmpeg.exec.mock.calls[0]![0] as string[]
  expect(args).toContain("0:2")
  expect(args).toContain("0:4")
  expect(args).not.toContain("0:0")
  expect(args.some((value) => value.includes("fps=48.000000"))).toBe(true)
})

it("keeps a silent source silent and uses a fallback frame rate if necessary", async () => {
  tracks({ ...video, avg_frame_rate: "0/0", r_frame_rate: undefined })
  await changeSpeed(file, 0.5, signal)
  const args = worker.ffmpeg.exec.mock.calls[0]![0] as string[]
  expect(args).not.toContain("-c:a")
  expect(args.some((value) => value.includes("fps=15.000000"))).toBe(true)
})

it("rejects files without pictures and closes a failed export", async () => {
  tracks(audio)
  await expect(changeSpeed(file, 2, signal)).rejects.toThrow(
    "Missing video stream"
  )
  expect(worker.ffmpeg.exec).not.toHaveBeenCalled()
  tracks(video, audio)
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(changeSpeed(file, 2, signal)).rejects.toThrow(
    "Could not export video at the selected speed"
  )
  expect(worker.close).toHaveBeenCalledTimes(2)
})
