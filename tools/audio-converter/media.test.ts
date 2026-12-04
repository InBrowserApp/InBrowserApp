import { expect, test, vi } from "vitest"
import { openLocalMedia } from "@workspace/local-media"
import { availableBitrates, encodingArguments, outputNames } from "./formats"
import { convertBatch } from "./media"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))
const open = vi.mocked(openLocalMedia)
const file = (name: string) => new File(["audio"], name)

test("creates portable and unique filenames even when original extensions or case differ", () => {
  expect(
    outputNames(
      [
        file("Voice: memo.m4a"),
        file("VOICE- MEMO.wma"),
        file("CON.wav"),
        file("演奏.flac"),
      ],
      "mp3"
    )
  ).toEqual(["Voice- memo.mp3", "VOICE- MEMO (2).mp3", "_CON.mp3", "演奏.mp3"])
})

test("exposes a mono-compatible Opus bitrate range and keeps bitrate out of lossless commands", () => {
  expect(availableBitrates("opus")).not.toContain(320)
  expect(availableBitrates("mp3")).toContain(320)
  expect(encodingArguments("flac", 192)).toEqual(["-c:a", "flac"])
  expect(encodingArguments("opus", 256)).toEqual([
    "-c:a",
    "libopus",
    "-b:a",
    "256k",
    "-af",
    "aformat=channel_layouts=mono|stereo",
    "-ar",
    "48000",
    "-frame_duration",
    "10",
  ])
  expect(encodingArguments("mp3", 96)).toEqual([
    "-c:a",
    "libmp3lame",
    "-b:a",
    "96k",
    "-af",
    "aformat=channel_layouts=mono|stereo",
  ])
})

test("continues after individual encoding and worker errors and frees temporary files", async () => {
  const files = [
    file("A.m4a"),
    file("Broken.ape"),
    file("Missing.wav"),
    file("B.wma"),
  ]
  const exec = vi
    .fn()
    .mockResolvedValueOnce(0)
    .mockResolvedValueOnce(1)
    .mockRejectedValueOnce(new Error("read failure"))
    .mockResolvedValueOnce(0)
  const readFile = vi.fn().mockResolvedValue(Uint8Array.of(1, 2, 3))
  const deleteFile = vi.fn().mockResolvedValue(undefined)
  const close = vi.fn()
  const inputs = files.map((_, index) => `/input/source-${index}`)
  open.mockResolvedValue({
    ffmpeg: { exec, readFile, deleteFile },
    inputs,
    close,
  } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)

  const signal = new AbortController().signal
  const start = vi.fn()
  const result = vi.fn()
  await convertBatch(files, "mp3", 96, signal, start, result)

  expect(open).toHaveBeenCalledWith(files, signal)
  expect(start.mock.calls).toEqual([[0], [1], [2], [3]])
  expect(exec).toHaveBeenCalledWith([
    "-protocol_whitelist",
    "file",
    "-i",
    inputs[0],
    "-map",
    "0:a:0",
    "-c:a",
    "libmp3lame",
    "-b:a",
    "96k",
    "-af",
    "aformat=channel_layouts=mono|stereo",
    "converted-0.mp3",
  ])
  expect(
    result.mock.calls.map(([index, output]) => [index, output?.name])
  ).toEqual([
    [0, "A.mp3"],
    [1, undefined],
    [2, undefined],
    [3, "B.mp3"],
  ])
  expect(deleteFile).toHaveBeenCalledTimes(4)
  expect(close).toHaveBeenCalledOnce()
})

test("does not publish or start another file after cancellation", async () => {
  const files = [file("A.m4a"), file("B.wma")]
  const controller = new AbortController()
  const exec = vi.fn().mockImplementation(() => {
    controller.abort()
    return Promise.reject(new Error("terminated"))
  })
  const close = vi.fn()
  open.mockResolvedValue({
    ffmpeg: { exec },
    inputs: ["/input/source", "/input/source-1"],
    close,
  } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)
  const onResult = vi.fn()
  await expect(
    convertBatch(files, "wav", 192, controller.signal, vi.fn(), onResult)
  ).rejects.toHaveProperty("name", "AbortError")
  expect(exec).toHaveBeenCalledOnce()
  expect(onResult).not.toHaveBeenCalled()
  expect(close).toHaveBeenCalledOnce()
})
