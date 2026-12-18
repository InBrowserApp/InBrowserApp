import { expect, it, vi } from "vitest"
import { encodeWav } from "@workspace/pcm-audio"
import { openLocalMedia } from "@workspace/local-media"
import { reverseAudio } from "./reverse"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))

function setup(rate = 8000, channels = 1, frames = 1) {
  const bytes = new Uint8Array(encodeWav([new Float32Array(frames)], rate, 0))
  const ffmpeg = {
    ffprobe: vi.fn().mockResolvedValue(-1),
    exec: vi.fn().mockResolvedValue(0),
    readFile: vi
      .fn()
      .mockResolvedValueOnce(
        JSON.stringify({ streams: [{ sample_rate: String(rate), channels }] })
      )
      .mockResolvedValue(bytes),
  }
  const close = vi.fn()
  vi.mocked(openLocalMedia).mockResolvedValue({
    input: "source",
    inputs: ["source"],
    ffmpeg,
    close,
  } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)
  const run = () =>
    reverseAudio(new File([], "audio"), new AbortController().signal)
  return { run, ffmpeg, close, bytes }
}
it("bounds buffering before reversing and accepts exactly five minutes", async () => {
  const { run, ffmpeg, close } = setup(8000, 1, 2400000)
  expect(await run()).toMatchObject({ type: "audio/wav", size: 4800044 })
  expect(ffmpeg.exec).toHaveBeenCalledWith(
    expect.arrayContaining([
      "0:a:0",
      "aformat=sample_fmts=s16,atrim=end_sample=2400001,areverse",
      "pcm_s16le",
    ])
  )
  expect(close).toHaveBeenCalledOnce()
  expect(await setup(8000, 1, 2400001).run()).toBe("tooLong")
})
it.each([
  [96000, 1, "unsupported"],
  [48000, 6, "unsupported"],
  [0, 2, "error"],
])(
  "rejects rate %i and channels %i before decoding",
  async (rate, channels, reason) => {
    const { run, ffmpeg, close } = setup(rate, channels)
    expect(await run()).toBe(reason)
    expect(ffmpeg.exec).not.toHaveBeenCalled()
    expect(close).toHaveBeenCalledOnce()
  }
)
it("rejects failed commands, empty and unexpected WAV output", async () => {
  {
    const { run, ffmpeg, close } = setup()
    ffmpeg.exec.mockResolvedValue(1)
    expect(await run()).toBe("error")
    expect(close).toHaveBeenCalledOnce()
  }
  expect(await setup(8000, 1, 0).run()).toBe("error")
  const { bytes, run } = setup()
  bytes[36] = 0
  expect(await run()).toBe("error")
})
