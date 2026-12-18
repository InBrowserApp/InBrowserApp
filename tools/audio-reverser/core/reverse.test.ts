import { expect, it, vi } from "vitest"
import { encodeWav } from "@workspace/pcm-audio"
import { openLocalMedia } from "@workspace/local-media"
import { reverseAudio } from "./reverse"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))

function setup(rate = 8000, channels = 1, frames = 1, stream = {}) {
  const bytes = new Uint8Array(44 + 2 * frames)
  bytes.set(new Uint8Array(encodeWav([new Float32Array(0)], rate, 0)))
  const ffmpeg = {
    ffprobe: vi.fn().mockResolvedValue(-1),
    exec: vi.fn().mockResolvedValue(0),
    readFile: vi
      .fn()
      .mockResolvedValueOnce(
        JSON.stringify({
          streams: [{ sample_rate: String(rate), channels, ...stream }],
        })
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
      "aformat=sample_fmts=s16,atrim=end_sample=2401024,areverse",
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
  const failed = setup()
  failed.ffmpeg.exec.mockResolvedValue(1)
  expect(await failed.run()).toBe("error")
  expect(failed.close).toHaveBeenCalledOnce()
  expect(await setup(8000, 1, 0).run()).toBe("error")
  const { bytes, run } = setup()
  bytes[36] = 0
  expect(await run()).toBe("error")
})

it("removes only the partial final AAC packet padding from five-minute M4A audio", async () => {
  const track = {
    codec_name: "aac",
    time_base: "1/48000",
    duration_ts: 14400000,
  }
  const { run, bytes } = setup(48000, 1, 14400512, track)

  const result = await run()
  expect(result).toMatchObject({ size: 28800044 })
  expect(new DataView(bytes.buffer).getUint32(40, true)).toBe(28800000)
  expect(
    await setup(48000, 1, 14400512, { ...track, duration_ts: 14400480 }).run()
  ).toBe("tooLong")
  expect(await setup(48000, 1, 14401024, track).run()).toBe("tooLong")
})
