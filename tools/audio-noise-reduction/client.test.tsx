import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"

import AudioNoiseReduction from "./client"
import { reduceNoise } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ reduceNoise: vi.fn() }))
const process = vi.mocked(reduceNoise)
const wave = new Blob(["wav"], { type: "audio/wav" })

beforeEach(() => process.mockReset().mockResolvedValue(wave))
afterEach(cleanup)

function setup() {
  const { container } = render(<AudioNoiseReduction messages={messages} />)
  const picker = container.querySelector('input[type="file"]')!
  return (name = "speech.wav") =>
    fireEvent.change(picker, { target: { files: [new File([], name)] } })
}

it("defaults to medium, exports a cleaned WAV, and keeps the preview position when switching", async () => {
  const open = setup()
  open("interview.v2.wav")
  expect(
    screen.getByRole<HTMLInputElement>("radio", { name: messages.medium })
      .checked
  ).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: messages.reduce }))
  const download = await screen.findByRole("link", { name: messages.download })
  expect(screen.queryByRole("button", { name: messages.reduce })).toBeNull()
  expect(download.getAttribute("download")).toBe(
    "interview.v2-noise-reduced.wav"
  )
  expect(process).toHaveBeenCalledWith(
    expect.any(File),
    "medium",
    expect.any(AbortSignal)
  )

  const audio = screen.getByLabelText<HTMLAudioElement>(messages.cleaned)
  audio.currentTime = 1.2
  fireEvent.click(screen.getByRole("button", { name: messages.original }))
  audio.currentTime = 0
  fireEvent.loadedMetadata(audio)
  expect(audio.currentTime).toBe(1.2)
  expect(audio.getAttribute("aria-label")).toBe(messages.original)
  fireEvent.click(screen.getByRole("button", { name: messages.original }))
  fireEvent.loadedMetadata(audio)
  expect(audio.currentTime).toBe(1.2)

  fireEvent.click(screen.getByRole("radio", { name: messages.light }))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.reduce }))
  await screen.findByRole("link", { name: messages.download })
  expect(process).toHaveBeenLastCalledWith(
    expect.any(File),
    "light",
    expect.any(AbortSignal)
  )
})

it("cancels processing and retries after a filter error", async () => {
  const open = setup()
  let finish!: (blob: Blob) => void
  process.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  open()
  fireEvent.click(screen.getByRole("button", { name: messages.reduce }))
  await waitFor(() => expect(process).toHaveBeenCalledOnce())
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(process.mock.calls[0]![2].aborted).toBe(true)
  await act(async () => finish(wave))
  expect(screen.queryByRole("link", { name: messages.download })).toBeNull()

  process.mockRejectedValueOnce(new Error("Could not filter"))
  fireEvent.click(screen.getByRole("button", { name: messages.reduce }))
  expect((await screen.findByRole("alert")).textContent).toBe(messages.error)
  fireEvent.click(screen.getByRole("button", { name: messages.reduce }))
  expect(
    await screen.findByRole("link", { name: messages.download })
  ).toBeTruthy()
})
