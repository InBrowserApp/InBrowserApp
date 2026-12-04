import { expect, test, vi } from "vitest"
import { openLocalMedia } from "@workspace/local-media"
import { renderAudio } from "./media"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))
const open = vi.mocked(openLocalMedia)
const file = new File(["audio"], "Recording.wav")

test.each([
  {
    speed: 1.5,
    preservePitch: true,
    format: "mp3" as const,
    filter: "atempo=1.5,aformat=channel_layouts=mono|stereo",
    codec: "libmp3lame",
    mime: "audio/mpeg",
  },
  {
    speed: 0.75,
    preservePitch: false,
    format: "wav" as const,
    filter: "aresample=48000,asetrate=36000,aresample=48000",
    codec: "pcm_s16le",
    mime: "audio/wav",
  },
])(
  "renders $format at $speed with the configured pitch behavior",
  async ({ speed, preservePitch, format, filter, codec, mime }) => {
    const exec = vi.fn().mockResolvedValue(0)
    const readFile = vi.fn().mockResolvedValue(Uint8Array.of(1, 2, 3))
    const close = vi.fn()
    const signal = new AbortController().signal
    open.mockResolvedValue({
      ffmpeg: { exec, readFile },
      input: "/input/source",
      close,
    } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)

    const output = await renderAudio(
      file,
      { speed, preservePitch, format },
      signal
    )
    expect(open).toHaveBeenCalledWith(file, signal)
    expect(exec).toHaveBeenCalledWith(
      expect.arrayContaining([
        "-protocol_whitelist",
        "file",
        "-map",
        "0:a:0",
        "-af",
        filter,
        "-c:a",
        codec,
      ])
    )
    expect(readFile).toHaveBeenCalledWith(`adjusted.${format}`, "binary")
    expect(output.name).toBe(`Recording-${speed}x.${format}`)
    expect(output.type).toBe(mime)
    expect(close).toHaveBeenCalledOnce()
  }
)

test("terminates the worker if the file cannot be exported", async () => {
  const close = vi.fn()
  open.mockResolvedValue({
    ffmpeg: { exec: vi.fn().mockResolvedValue(1) },
    input: "/input/source",
    close,
  } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)
  await expect(
    renderAudio(
      file,
      { speed: 2, preservePitch: true, format: "wav" },
      new AbortController().signal
    )
  ).rejects.toThrow("Could not export adjusted audio")
  expect(close).toHaveBeenCalledOnce()
})
