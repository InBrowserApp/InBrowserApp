import { beforeEach, expect, it, vi } from "vitest"
import { flipVideo } from "./media"

const worker = vi.hoisted(() => ({
  ffmpeg: { ffprobe: vi.fn(), exec: vi.fn(), readFile: vi.fn() },
  input: "/input/source",
  close: vi.fn(),
}))
vi.mock("@workspace/local-media", () => ({
  openLocalMedia: async () => worker,
}))

const file = new File([], "clip.webm")
const signal = new AbortController().signal
const video = { index: 2, width: 321, height: 181 }
function probe(streams: object[]) {
  worker.ffmpeg.readFile.mockResolvedValueOnce(JSON.stringify({ streams }))
}
beforeEach(() => {
  vi.resetAllMocks()
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockResolvedValue(Uint8Array.of(1))
})
it("mirrors the displayed frame before padding and maps optional audio", async () => {
  probe([{ ...video, time_base: "1/1000" }])
  expect((await flipVideo(file, "horizontal", signal)).type).toBe("video/mp4")
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "0:2",
      "0:a:0?",
      "libx264",
      "aac",
      "vfr",
      "-enc_time_base",
      "1/1000",
      "-abort_on",
      "empty_output_stream",
      "hflip,pad=ceil(iw/2)*2:ceil(ih/2)*2",
    ])
  )
  expect(worker.close).toHaveBeenCalledOnce()
})
it("uses a vertical filter and closes on encoder failure", async () => {
  probe([video])
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(flipVideo(file, "vertical", signal)).rejects.toThrow(
    "Could not flip"
  )
  expect(worker.ffmpeg.exec.mock.calls[0]![0]).toContain("1:90000")
  expect(worker.ffmpeg.exec.mock.calls[0]![0]).toContain(
    "vflip,pad=ceil(iw/2)*2:ceil(ih/2)*2"
  )
  expect(worker.close).toHaveBeenCalledOnce()
})
it("rejects audio-only files and frees the worker", async () => {
  probe([])
  await expect(flipVideo(file, "horizontal", signal)).rejects.toThrow(
    "Missing video"
  )
  expect(worker.ffmpeg.exec).not.toHaveBeenCalled()
  expect(worker.close).toHaveBeenCalledOnce()
})
