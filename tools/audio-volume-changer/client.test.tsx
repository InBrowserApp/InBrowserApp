import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import AudioVolumeChanger from "./client"
import { decodeShortAudio as decode } from "@workspace/pcm-audio/decode"
import m from "./messages/en.json"

vi.mock("@workspace/pcm-audio/decode", () => ({ decodeShortAudio: vi.fn() }))
const audio = {
  numberOfChannels: 1,
  getChannelData: () => new Float32Array([0]),
} as unknown as AudioBuffer
const postMessage = vi.fn()
const terminate = vi.fn()
function setup() {
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (event: MessageEvent) => void
      terminate = terminate
      postMessage(request: unknown) {
        postMessage(request)
        this.onmessage(
          new MessageEvent("message", {
            data: { output: new Blob(), applied: 2.12 },
          })
        )
      }
    }
  )
  const { container } = render(<AudioVolumeChanger messages={m} lang="de" />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([], "a.mp3")] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.resetAllMocks()
})
it("shows applied gain, preserves the same selection and removes stale downloads", async () => {
  vi.mocked(decode).mockResolvedValue(audio)
  setup()
  fireEvent.click(screen.getByText(m.example))
  const apply = await screen.findByRole<HTMLButtonElement>("button", {
    name: m.apply,
  })
  fireEvent.click(apply)
  expect((await screen.findByRole("link")).getAttribute("download")).toBe(
    "chime-volume.wav"
  )
  expect(apply.disabled).toBe(true)
  expect(postMessage).toHaveBeenCalledWith({
    channels: [expect.any(Float32Array)],
    gain: 6,
  })
  expect(screen.getByText("+2,12 dB")).toBeTruthy()
  expect(screen.getByText(m.limited, { exact: false })).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: "+6 dB" }))
  expect(screen.getByRole("link")).toBeTruthy()
  fireEvent.change(screen.getByRole("slider"), { target: { value: "-2.5" } })
  expect(screen.queryByRole("link")).toBeNull()
  expect(apply.disabled).toBe(false)
  fireEvent.click(apply)
  expect(screen.queryByText(m.limited, { exact: false })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: "0 dB" }))
  vi.stubGlobal("Worker", undefined)
  fireEvent.click(apply)
  await screen.findByText(m.error)
})
it("ignores stale decodes and reports unsupported or broken files", async () => {
  let finish!: (value: AudioBuffer) => void
  vi.mocked(decode)
    .mockReturnValueOnce(
      new Promise<AudioBuffer>((resolve) => {
        finish = resolve
      })
    )
    .mockResolvedValueOnce("unsupported")
    .mockRejectedValueOnce(new Error())
  const pick = setup()
  pick()
  pick()
  await screen.findByText(m.unsupported)
  await act(async () => finish(audio))
  expect(screen.queryByRole("slider")).toBeNull()
  pick()
  await screen.findByText(m.error)
})
it("locks adjustments during export and explains silence without a download", async () => {
  vi.mocked(decode).mockResolvedValue(audio)
  const pick = setup()
  let reply!: () => void
  vi.stubGlobal(
    "Worker",
    class {
      onmessage!: (e: MessageEvent) => void
      terminate = terminate
      postMessage() {
        reply = () =>
          this.onmessage(new MessageEvent("message", { data: "silent" }))
      }
    }
  )
  pick()
  fireEvent.click(await screen.findByText(m.apply))
  expect(screen.getByRole<HTMLInputElement>("slider").disabled).toBe(true)
  act(() => reply())
  expect(screen.getByText(m.silent)).toBeTruthy()
  expect(screen.queryByRole("link")).toBeNull()
})
