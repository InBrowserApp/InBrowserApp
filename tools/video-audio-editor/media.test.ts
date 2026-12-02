import { beforeEach, expect, it, vi } from "vitest"
import { openLocalMedia } from "@workspace/local-media"
import { editAudio } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: {
    ffprobe: vi.fn(),
    exec: vi.fn(),
    readFile: vi.fn(),
    deleteFile: vi.fn(),
  },
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: vi.fn(async (files: File | File[]) => ({
    ...worker,
    input: "/input/source",
    inputs: Array.isArray(files)
      ? ["/input/source", "/input/source-1"]
      : ["/input/source"],
  })),
}))

const video = new File([], "clip.mov")
const audio = new File([], "music.wav")
const signal = new AbortController().signal
const h264 = {
  index: 1,
  codec_name: "h264",
  pix_fmt: "yuv420p",
  start_time: "1.500000",
  duration: "3.000000",
}

function probe(tracks: object[], start_time?: string, format_name?: string) {
  return JSON.stringify({
    streams: tracks,
    format: { start_time, format_name },
  })
}

beforeEach(() => {
  vi.clearAllMocks()
  worker.ffmpeg.ffprobe.mockResolvedValue(-1)
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile
    .mockReset()
    .mockImplementation(async (name: string) =>
      name === "V.json"
        ? probe([h264], "1.500000")
        : name === "a.json"
          ? probe([{ index: 0, codec_name: "pcm_s16le" }])
          : name === "video-packets.csv"
            ? "0.000000,N/A\n0.042000,N/A\n"
            : Uint8Array.of(1, 2, 3)
    )
})

it.each([
  h264,
  { ...h264, pix_fmt: "yuvj420p" },
  { ...h264, codec_name: "hevc", pix_fmt: "yuv420p10le" },
])(
  "removes every audio track and copies compatible video %#",
  async (track) => {
    worker.ffmpeg.readFile.mockResolvedValueOnce(probe([track]))
    const result = await editAudio(video, undefined, signal)
    expect(result.status).toBe("ready")
    expect(openLocalMedia).toHaveBeenCalledWith(video, signal)
    const command = worker.ffmpeg.exec.mock.calls[0]![0] as string[]
    expect(command).toEqual(
      expect.arrayContaining(["-map", "0:1", "-c:v", "copy", "edited.mp4"])
    )
    expect(command.filter((arg) => arg === "-map")).toHaveLength(1)
    expect(command).not.toContain("-c:a")
    expect(worker.close).toHaveBeenCalledOnce()
  }
)

it("replaces audio using the default tracks and limits it to the end of the picture", async () => {
  worker.ffmpeg.readFile
    .mockResolvedValueOnce(
      probe(
        [
          { ...h264, index: 0 },
          { ...h264, disposition: { default: 1 } },
        ],
        "1.000000"
      )
    )
    .mockResolvedValueOnce(
      probe([
        { index: 0, codec_name: "aac" },
        { index: 2, codec_name: "aac", disposition: { default: 1 } },
      ])
    )
  const result = await editAudio(video, audio, signal)
  expect(result).toEqual({ status: "ready", blob: expect.any(Blob) })
  expect(openLocalMedia).toHaveBeenCalledWith([video, audio], signal)
  const command = worker.ffmpeg.exec.mock.calls[0]![0] as string[]
  expect(command).toEqual(
    expect.arrayContaining([
      "/input/source-1",
      "0:1",
      "1:2",
      "aac",
      "asetpts=PTS-STARTPTS,apad,atrim=end=3.500000",
    ])
  )
  expect(command).not.toContain("-shortest")
})

it("uses the actual video end when container track duration is unavailable", async () => {
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    probe([{ index: 0, codec_name: "vp9" }])
  )
  await editAudio(video, audio, signal)
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "0:0",
      "libx264",
      "pad=ceil(iw/2)*2:ceil(ih/2)*2",
      "1:0",
      "asetpts=PTS-STARTPTS,apad",
      "-shortest",
    ])
  )
})

it.each([
  ["-0.007000", "4.007000"],
  [undefined, "3.000000"],
] as const)(
  "uses presentation packet order to time replacement in Matroska %#",
  async (origin, end) => {
    worker.ffmpeg.readFile
      .mockResolvedValueOnce(
        probe(
          [{ ...h264, start_time: "1.000000", duration: "6.008000" }],
          origin,
          "matroska,webm"
        )
      )
      .mockResolvedValueOnce(probe([{ index: 0, codec_name: "pcm_s16le" }]))
      .mockResolvedValueOnce(
        "1.000000,1.000000\n3.000000,1.000000\nN/A,N/A\n2.000000,1.000000\n"
      )
    await editAudio(video, audio, signal)
    expect(worker.ffmpeg.ffprobe).toHaveBeenLastCalledWith(
      expect.arrayContaining([
        "-select_streams",
        "1",
        "packet=pts_time,duration_time",
        "video-packets.csv",
      ])
    )
    expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
      expect.arrayContaining([`asetpts=PTS-STARTPTS,apad,atrim=end=${end}`])
    )
    expect(worker.ffmpeg.deleteFile).toHaveBeenCalledWith("video-packets.csv")
  }
)

it("identifies missing or unreadable input tracks before encoding", async () => {
  worker.ffmpeg.readFile.mockResolvedValueOnce(probe([]))
  await expect(editAudio(video, undefined, signal)).resolves.toEqual({
    status: "invalidVideo",
  })
  worker.ffmpeg.readFile
    .mockResolvedValueOnce(probe([h264]))
    .mockRejectedValueOnce(new Error("bad probe"))
  await expect(editAudio(video, audio, signal)).resolves.toEqual({
    status: "invalidAudio",
  })
  expect(worker.ffmpeg.exec).not.toHaveBeenCalled()
  expect(worker.close).toHaveBeenCalledTimes(2)
})

it("closes the worker on failed or aborted export", async () => {
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(editAudio(video, undefined, signal)).rejects.toThrow(
    "Could not export the MP4"
  )
  const controller = new AbortController()
  controller.abort()
  await expect(
    editAudio(video, audio, controller.signal)
  ).rejects.toHaveProperty("name", "AbortError")
  expect(worker.close).toHaveBeenCalledTimes(2)
})
