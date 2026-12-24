import { beforeEach, expect, it, vi } from "vitest"
import { reverseVideo } from "./media"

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
  index: 2,
  width: 1920,
  height: 1080,
  duration: "15",
  side_data_list: [{ rotation: 90 }],
}
function probe(streams: object[], duration?: string) {
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({ streams, format: { duration } })
  )
}
beforeEach(() => {
  vi.resetAllMocks()
  worker.ffmpeg.exec.mockResolvedValue(0)
  worker.ffmpeg.readFile.mockResolvedValue(Uint8Array.of(1))
})
it("limits frames and display dimensions before reversing the selected video", async () => {
  probe([video])
  const result = await reverseVideo(file, false, signal)
  expect(result?.type).toBe("video/mp4")
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "0:2",
      "libx264",
      "setpts=PTS-STARTPTS,fps=24:eof_action=pass,trim=end_frame=360,scale=540:960,setsar=1,format=yuv420p,reverse",
    ])
  )
  expect(worker.ffmpeg.ffprobe).toHaveBeenCalledOnce()
  expect(worker.close).toHaveBeenCalledOnce()
})
it("uses container duration when needed and fits audio to the clip before reversing", async () => {
  probe([{ index: 0, width: 320, height: 180 }], "1.5")
  probe([{ index: 1 }])
  await reverseVideo(file, true, signal)
  expect(worker.ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "0:1",
      "aac",
      expect.stringContaining("scale=320:180"),
      expect.stringContaining("atrim=end_sample=72000,areverse"),
    ])
  )
})
it("seeks both streams to the video start and removes the offset from container duration", async () => {
  worker.ffmpeg.readFile.mockResolvedValueOnce(
    JSON.stringify({
      streams: [{ index: 0, width: 320, height: 180, start_time: "12" }],
      format: { start_time: "10", duration: "17" },
    })
  )
  probe([{ index: 1 }])
  await reverseVideo(file, true, signal)
  const args = worker.ffmpeg.exec.mock.calls[0]![0]
  expect(args.slice(2, 8)).toEqual(["-ss", "2", "-t", "15", "-i", worker.input])
  expect(args).toContainEqual(
    expect.stringContaining("atrim=end_sample=720000,areverse")
  )
})

it("keeps silent clips silent", async () => {
  probe([video])
  probe([])
  await reverseVideo(file, true, signal)
  expect(worker.ffmpeg.exec.mock.calls[0]![0]).not.toContain("-af")
})
it("rejects long clips before encoding", async () => {
  probe([{ ...video, duration: "15.01" }])
  expect(await reverseVideo(file, true, signal)).toBeNull()
  expect(worker.ffmpeg.exec).not.toHaveBeenCalled()
  expect(worker.close).toHaveBeenCalledOnce()
})
it("closes the worker on unknown duration and encoder errors", async () => {
  probe([{ ...video, duration: undefined }])
  await expect(reverseVideo(file, false, signal)).rejects.toThrow("duration")
  probe([video])
  worker.ffmpeg.exec.mockResolvedValueOnce(1)
  await expect(reverseVideo(file, false, signal)).rejects.toThrow("reverse")
  expect(worker.close).toHaveBeenCalledTimes(2)
})
