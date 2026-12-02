import { beforeEach, expect, it, vi } from "vitest"

import { mergeVideos } from "./media"

const fake = vi.hoisted(() => ({
  ffmpeg: {
    ffprobe: vi.fn(),
    exec: vi.fn(),
    readFile: vi.fn(),
    writeFile: vi.fn(),
  },
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async (files: File[]) => ({
    ...fake,
    inputs: files.map((_, index) => `/input/source-${index}`),
  }),
}))

const files = [new File([], "first.mov"), new File([], "second.webm")]
const signal = new AbortController().signal
const video = { codec_type: "video", width: 640, height: 360 }
const audio = { codec_type: "audio" }

function probe(streams: object[], duration = "2") {
  fake.ffmpeg.readFile
    .mockResolvedValueOnce(JSON.stringify({ streams }))
    .mockResolvedValueOnce(duration)
}

beforeEach(() => {
  vi.resetAllMocks()
  fake.ffmpeg.ffprobe.mockResolvedValue(-1)
  fake.ffmpeg.exec.mockResolvedValue(0)
})

it("fits clips to the first frame, fills silent clips, and encodes joined audio once", async () => {
  probe([video, audio], "3")
  probe([{ ...video, width: 360, height: 640 }])
  fake.ffmpeg.readFile.mockResolvedValueOnce(Uint8Array.of(1, 2, 3))
  const progress = vi.fn()
  const result = await mergeVideos(files, signal, progress)
  expect(result).toEqual({ status: "ready", blob: expect.any(Blob) })
  expect(progress.mock.calls).toEqual([[1], [2]])
  const first = fake.ffmpeg.exec.mock.calls[0]![0] as string[]
  const second = fake.ffmpeg.exec.mock.calls[1]![0] as string[]
  expect(first).toEqual(
    expect.arrayContaining(["0:a:0", "pcm_s16le", "-shortest"])
  )
  expect(first[first.indexOf("-bf") + 1]).toBe("0")
  expect(second).toEqual(
    expect.arrayContaining(["anullsrc=r=48000:cl=stereo", "1:a:0", "pcm_s16le"])
  )
  const filter = first[first.indexOf("-vf") + 1]
  expect(filter).toContain("pad=640:360")
  expect(filter).toContain("fps=30:eof_action=pass")
  expect(second).toContain(filter)
  expect(fake.ffmpeg.writeFile).toHaveBeenCalledWith(
    "clips.txt",
    "file 'clip-0.mov'\nduration 3\nfile 'clip-1.mov'\nduration 2"
  )
  expect(fake.ffmpeg.exec).toHaveBeenLastCalledWith(
    expect.arrayContaining([
      "concat",
      "clips.txt",
      "copy",
      "aac",
      "[1:a:0]atrim=end=3,asetpts=PTS-STARTPTS[a0];[2:a:0]atrim=end=2,asetpts=PTS-STARTPTS[a1];[a0][a1]concat=n=2:v=0:a=1[joined]",
    ])
  )
  expect(fake.close).toHaveBeenCalledOnce()
})

it.each([
  [
    { ...video, width: 3840, height: 2160, side_data_list: [{ rotation: 90 }] },
    "1080:1920",
  ],
  [
    { ...video, width: 720, height: 480, sample_aspect_ratio: "8:9" },
    "640:480",
  ],
])("uses the first clip's displayed dimensions %#", async (first, canvas) => {
  probe([first])
  probe([video])
  fake.ffmpeg.readFile.mockResolvedValueOnce(Uint8Array.of(1))
  await mergeVideos(files, signal, vi.fn())
  expect(fake.ffmpeg.exec).toHaveBeenNthCalledWith(
    1,
    expect.arrayContaining([expect.stringContaining(`pad=${canvas}:`)])
  )
})

it("identifies the unreadable clip and closes the worker", async () => {
  probe([video])
  probe([{ ...video, disposition: { attached_pic: 1 } }, audio])
  await expect(mergeVideos(files, signal, vi.fn())).resolves.toEqual({
    status: "clipError",
    index: 1,
  })
  expect(fake.ffmpeg.exec).toHaveBeenCalledOnce()
  expect(fake.close).toHaveBeenCalledOnce()
})

it("ignores an in-flight result after cancellation", async () => {
  const controller = new AbortController()
  probe([video])
  fake.ffmpeg.exec.mockImplementationOnce(async () => {
    controller.abort()
    return 1
  })
  await expect(
    mergeVideos(files, controller.signal, vi.fn())
  ).rejects.toHaveProperty("name", "AbortError")
  expect(fake.close).toHaveBeenCalledOnce()
})

it("identifies a normalized clip with missing frame timing", async () => {
  probe([video], "N/A")
  await expect(mergeVideos(files, signal, vi.fn())).resolves.toEqual({
    status: "clipError",
    index: 0,
  })
  expect(fake.ffmpeg.writeFile).not.toHaveBeenCalled()
})

it("rejects a failed final MP4 and closes the worker", async () => {
  probe([video])
  probe([video])
  fake.ffmpeg.exec
    .mockResolvedValueOnce(0)
    .mockResolvedValueOnce(0)
    .mockResolvedValueOnce(1)
  await expect(mergeVideos(files, signal, vi.fn())).rejects.toThrow(
    "Could not join clips"
  )
  expect(fake.close).toHaveBeenCalledOnce()
})
