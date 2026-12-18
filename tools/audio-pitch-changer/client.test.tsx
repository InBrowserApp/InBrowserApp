/// <reference lib="es2024.promise" />
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { openLocalMedia } from "@workspace/local-media"
import { encodeWav } from "@workspace/pcm-audio"
import AudioPitchChanger from "./client"
import { changePitch } from "./core/pitch"
import m from "./messages/en.json"

vi.mock("@workspace/local-media", () => ({ openLocalMedia: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
})
function engine() {
  const bytes = new Uint8Array(encodeWav([new Float32Array(12)], 48000, 0))
  const ffmpeg = {
    exec: vi.fn().mockResolvedValue(0),
    readFile: vi.fn().mockResolvedValue(bytes),
  }
  const close = vi.fn()
  vi.mocked(openLocalMedia).mockResolvedValue({
    ffmpeg,
    input: "source",
    close,
  } as unknown as Awaited<ReturnType<typeof openLocalMedia>>)
  return { ffmpeg, close, bytes }
}
const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const click = (name: string) => fireEvent.click(button(name))
function setup() {
  const { container } = render(<AudioPitchChanger lang="en" messages={m} />)
  click(m.example)
  return () =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [new File([], "practice.mp3")] },
    })
}

test("compensates the rounded sample rate and discards outdated downloads", async () => {
  const { ffmpeg, close } = engine()
  setup()
  expect(screen.getByText(/392 Hz/)).toBeTruthy()
  click(m.apply)
  const link = await screen.findByRole("link")
  expect(screen.getByText(m.short)).toBeTruthy()
  expect(link.getAttribute("download")).toBe("chime-pitch-2.wav")
  expect(ffmpeg.exec.mock.calls[0]![0]).toContain(
    "aresample=48000,asetrate=42763,aresample=48000,atempo=" +
      48000 / 42763 +
      ",aformat=channel_layouts=mono|stereo,atrim=end_sample=28800001"
  )
  expect(close).toHaveBeenCalledOnce()
  click(m.higher)
  expect(screen.queryByRole("link")).toBeNull()
  click(m.higher)
  expect(button(m.apply).disabled).toBe(true)
  expect(screen.getByText(m.unchanged)).toBeTruthy()
  click(m.lower)
  fireEvent.change(screen.getByRole("slider"), { target: { value: "12" } })
  expect(screen.getByText("+12").closest("output")?.textContent).toBe(
    m.shift + " +12"
  )
  ffmpeg.readFile.mockResolvedValueOnce(
    new Uint8Array(encodeWav([new Float32Array(48000)], 48000, 0))
  )
  expect(button(m.higher).disabled).toBe(true)
  click(m.apply)
  expect((await screen.findByRole("link")).getAttribute("download")).toBe(
    "chime-pitch+12.wav"
  )
  expect(screen.queryByText(m.short)).toBeNull()
  expect(screen.getByText(m.ready)).toBeTruthy()
  expect(ffmpeg.exec.mock.calls[1]![0]).toContainEqual(
    expect.stringContaining("asetrate=96000,aresample=48000,atempo=0.5")
  )
})
test("aborts rendering, reports codec failures and accepts another file", async () => {
  const { ffmpeg } = engine()
  const { promise, resolve: finish } = Promise.withResolvers<number>()
  ffmpeg.exec
    .mockReturnValueOnce(promise)
    .mockRejectedValueOnce(new Error("decode"))
  const replace = setup()
  click(m.apply)
  await waitFor(() => expect(ffmpeg.exec).toHaveBeenCalledOnce())
  expect(screen.getByText(m.processing)).toBeTruthy()
  click(m.cancel)
  expect(vi.mocked(openLocalMedia).mock.calls[0]![1].aborted).toBe(true)
  await act(async () => finish(0))
  expect(screen.queryByRole("link")).toBeNull()
  click(m.apply)
  expect((await screen.findByRole("alert")).textContent).toBe(m.error)
  replace()
  click(m.apply)
  expect((await screen.findByRole("link")).getAttribute("download")).toBe(
    "practice-pitch-2.wav"
  )
})
test("refuses failed, empty, malformed and over-limit output", async () => {
  const { ffmpeg, bytes, close } = engine()
  const run = () =>
    changePitch(new File([], "song.wav"), -12, new AbortController().signal)
  ffmpeg.exec.mockResolvedValueOnce(1)
  expect(await run()).toBe("error")
  ffmpeg.readFile.mockResolvedValueOnce(new Uint8Array(44))
  expect(await run()).toBe("error")
  const large = new Uint8Array(44 + 28800001 * 2)
  large.set(bytes)
  ffmpeg.readFile.mockResolvedValueOnce(large)
  expect(await run()).toBe("tooLong")
  bytes[36] = 0
  expect(await run()).toBe("error")
  expect(close).toHaveBeenCalledTimes(4)
})
