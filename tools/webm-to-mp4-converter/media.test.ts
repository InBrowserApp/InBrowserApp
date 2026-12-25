import { beforeEach, expect, it, vi } from "vitest"
import { convertVideo } from "./media"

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
it("converts durationless recordings and selects the main tracks", async () => {
  probe([video])
  probe([{ index: 1 }, { index: 3, disposition: { default: 1 } }])
  expect((await convertVideo(file, signal)).type).toBe("video/mp4")
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "0:2",
      "0:3",
      "libx264",
      "aac",
      "vfr",
      "-enc_time_base",
      "1:1000",
      "-abort_on",
      "empty_output_stream",
      "pad=ceil(iw/2)*2:ceil(ih/2)*2",
    ])
  )
  expect(worker.close).toHaveBeenCalledOnce()
})
it("keeps silent WebM silent and closes on encoder failure", async () => {
  probe([video])
  probe([])
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(convertVideo(file, signal)).rejects.toThrow("Could not convert")
  expect(worker.ffmpeg.exec.mock.calls[0]![0]).not.toContain("aac")
  expect(worker.close).toHaveBeenCalledOnce()
})
it("rejects audio-only files and frees the worker", async () => {
  probe([])
  await expect(convertVideo(file, signal)).rejects.toThrow("Missing video")
  expect(worker.ffmpeg.exec).not.toHaveBeenCalled()
  expect(worker.close).toHaveBeenCalledOnce()
})
