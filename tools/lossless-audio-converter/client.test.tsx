import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import LosslessAudioConverter from "./client"
import { openLosslessAudio } from "./media"
import messages from "./messages/en.json"
import type { LosslessAudio } from "./media"

vi.mock("./media", () => ({ openLosslessAudio: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const open = vi.mocked(openLosslessAudio)
const convert = vi.fn()
const source: LosslessAudio = {
  info: { format: "wav", bitDepth: 24, sampleRate: 44100, channels: 2 },
  convert,
}
const output = new Blob(["pcm"], { type: "audio/flac" })

beforeEach(() => {
  vi.resetAllMocks()
  open.mockResolvedValue(source)
  convert.mockResolvedValue(output)
})

afterEach(cleanup)

function setup() {
  const { container } = render(
    <LosslessAudioConverter messages={messages} lang="en" />
  )
  const input = container.querySelector('input[type="file"]')!
  return (name: string) =>
    fireEvent.change(input, { target: { files: [new File([], name)] } })
}

it("defaults to another format, shows encoding details, and downloads an accurately named file", async () => {
  const choose = setup()
  choose("recording.v2.wav")
  expect(screen.getByRole("status").textContent).toBe(messages.reading)
  const flac = await screen.findByRole<HTMLInputElement>("radio", {
    name: "FLAC",
  })
  expect(flac.checked).toBe(true)
  expect(screen.queryByRole("radio", { name: "WAV" })).toBeNull()
  expect(screen.getByText("44,100 Hz")).toBeTruthy()
  expect(screen.getByText("24-bit")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.convert }))
  const download = await screen.findByRole("button", { name: "Download FLAC" })
  expect(convert).toHaveBeenCalledWith("flac")
  fireEvent.click(download)
  expect(downloadBlob).toHaveBeenCalledWith(output, "recording.v2.flac")

  fireEvent.click(screen.getByRole("radio", { name: "ALAC (M4A)" }))
  expect(screen.queryByRole("button", { name: "Download FLAC" })).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.convert }))
  fireEvent.click(
    await screen.findByRole("button", { name: "Download ALAC (M4A)" })
  )
  expect(downloadBlob).toHaveBeenLastCalledWith(output, "recording.v2.m4a")
})

it("explains input and export failures and supports retrying", async () => {
  open
    .mockResolvedValueOnce(null)
    .mockRejectedValueOnce(new Error("Read failed"))
  const choose = setup()
  choose("aac.m4a")
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.unsupported
  )
  choose("bad.wav")
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(messages.readError)
  )
  choose("good.wav")
  const start = await screen.findByRole("button", { name: messages.convert })
  convert.mockRejectedValueOnce(new Error("Conversion failed"))
  fireEvent.click(start)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.convertError
  )
  fireEvent.click(start)
  expect(
    await screen.findByRole("button", { name: "Download FLAC" })
  ).toBeTruthy()
})

it("discards an old conversion when the user chooses a different source", async () => {
  const choose = setup()
  let finish!: (output: Blob) => void
  convert.mockReturnValueOnce(
    new Promise((resolve) => {
      finish = resolve
    })
  )
  choose("old.wav")
  fireEvent.click(await screen.findByRole("button", { name: messages.convert }))
  expect(screen.getByRole("status").textContent).toBe(messages.converting)
  const oldSignal = open.mock.calls[0]![1]
  choose("new.wav")
  expect(oldSignal.aborted).toBe(true)
  await screen.findByRole("button", { name: messages.convert })
  await act(async () => finish(output))
  expect(screen.queryByRole("button", { name: "Download FLAC" })).toBeNull()
})
