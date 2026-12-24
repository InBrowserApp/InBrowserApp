import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import AudioFade from "./client"
import { decodeShortAudio as decode } from "@workspace/pcm-audio/decode"
import m from "./messages/en.json"

vi.mock("@workspace/pcm-audio/decode", () => ({
  decodeShortAudio: vi.fn(),
  shortAudioRate: 48000,
}))
const audio = {
  numberOfChannels: 1,
  length: 48000,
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
            data: new Blob(),
          })
        )
      }
    }
  )
  const { container } = render(<AudioFade messages={m} lang="de" />)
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
it("compares processed audio and drops stale downloads on edits", async () => {
  vi.mocked(decode).mockResolvedValue(audio)
  setup()()
  const apply = await screen.findByRole<HTMLButtonElement>("button", {
    name: m.apply,
  })
  const start = screen.getByLabelText<HTMLInputElement>(m.fadeIn)
  const end = screen.getByLabelText<HTMLInputElement>(m.fadeOut)
  expect(start.value).toBe("0,25")
  fireEvent.click(apply)
  expect(apply.getAttribute("aria-disabled")).toBe("true")
  fireEvent.click(apply)
  expect(postMessage).toHaveBeenCalledTimes(1)
  expect(postMessage).toHaveBeenCalledWith({
    channels: [expect.any(Float32Array)],
    fadeIn: 12000,
    fadeOut: 12000,
  })
  expect(screen.getByRole("link").getAttribute("download")).toBe("a-faded.wav")
  fireEvent.change(end, { target: { value: "1" } })
  expect(screen.queryByRole("link")).toBeNull()
  expect(screen.getByRole("alert").textContent).toBe(m.overlap)
  expect(apply.disabled).toBe(true)
  fireEvent.change(end, { target: { value: "" } })
  expect(end.getAttribute("aria-invalid")).toBe("true")
  expect(start.getAttribute("aria-invalid")).toBe("false")
  fireEvent.change(start, { target: { value: "0" } })
  fireEvent.change(end, { target: { value: "0" } })
  expect(screen.getByRole("alert").textContent).toBe(m.zero)
  fireEvent.change(start, { target: { value: "0,1" } })
  vi.stubGlobal("Worker", undefined)
  fireEvent.click(apply)
  expect(screen.getByText(m.error)).toBeTruthy()
})
it("supports a single millisecond without overlapping defaults", async () => {
  vi.mocked(decode).mockResolvedValue({ ...audio, length: 48 } as AudioBuffer)
  setup()()
  expect(
    (await screen.findByLabelText<HTMLInputElement>(m.fadeOut)).value
  ).toBe("0")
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
  expect(screen.queryByRole("textbox")).toBeNull()
  pick()
  await screen.findByText(m.error)
})
