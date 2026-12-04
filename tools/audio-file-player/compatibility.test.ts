import { expect, test, vi } from "vitest"
import { openLocalMedia } from "@workspace/local-media"
import { preparePlayback } from "./compatibility"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))
const open = vi.mocked(openLocalMedia)

test("creates an MP3 from the first audio stream and closes the worker", async () => {
  const file = new File(["audio"], "clip.wma")
  const signal = new AbortController().signal
  const exec = vi.fn().mockResolvedValue(0)
  const readFile = vi.fn().mockResolvedValue(Uint8Array.of(1, 2, 3))
  const close = vi.fn()
  open.mockResolvedValue({
    ffmpeg: { exec, readFile },
    input: "/input/source",
    close,
  } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)

  const output = await preparePlayback(file, signal)

  expect(open).toHaveBeenCalledWith(file, signal)
  expect(exec).toHaveBeenCalledWith(
    expect.arrayContaining(["-map", "0:a:0", "libmp3lame", "playback.mp3"])
  )
  expect(readFile).toHaveBeenCalledWith("playback.mp3", "binary")
  expect(output.type).toBe("audio/mpeg")
  expect(output.size).toBe(3)
  expect(close).toHaveBeenCalledOnce()
})

test("closes the worker when preparing an unsupported file fails", async () => {
  const exec = vi.fn().mockResolvedValue(1)
  const close = vi.fn()
  open.mockResolvedValue({
    ffmpeg: { exec },
    input: "/input/source",
    close,
  } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)

  await expect(
    preparePlayback(new File([""], "invalid.ape"), new AbortController().signal)
  ).rejects.toThrow("Could not prepare audio for playback")
  expect(close).toHaveBeenCalledOnce()
})
