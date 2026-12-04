import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { renderAudio } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ renderAudio: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const engine = vi.mocked(renderAudio)
const source = (name: string) => new File(["audio"], name)

function select(file: File) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  })
}

beforeEach(() => {
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:source")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
  vi.restoreAllMocks()
})

test("previews speed and pitch, estimates duration, and exports the selected settings", async () => {
  const file = source("Practice.wav")
  const output = source("Practice-0.5x.wav")
  engine.mockResolvedValue(output)
  render(<Client messages={messages} lang="en" />)
  select(file)
  const audio = document.querySelector("audio")!
  Object.defineProperty(audio, "duration", { value: 20 })
  fireEvent.loadedMetadata(audio)
  expect(audio.preservesPitch).toBe(true)
  fireEvent.click(screen.getByRole("button", { name: "0.5×" }))
  expect(audio.playbackRate).toBe(0.5)
  expect(screen.getByText("0:40")).toBeTruthy()

  fireEvent.click(screen.getByRole("switch", { name: messages.preservePitch }))
  expect(audio.preservesPitch).toBe(false)
  fireEvent.change(screen.getByLabelText(messages.outputFormat), {
    target: { value: "wav" },
  })
  fireEvent.click(screen.getByRole("button", { name: messages.export }))
  const download = await screen.findByRole("button", {
    name: messages.download,
  })
  expect(engine).toHaveBeenCalledWith(
    file,
    { speed: 0.5, preservePitch: false, format: "wav" },
    expect.any(AbortSignal)
  )
  fireEvent.click(download)
  expect(downloadBlob).toHaveBeenCalledWith(output, output.name)
  fireEvent.click(screen.getByRole("button", { name: "1.25×" }))
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})

test("still offers export when the source cannot be previewed and aborts a replaced file", async () => {
  engine.mockImplementation(
    (_, __, signal) =>
      new Promise((_, reject) =>
        signal.addEventListener("abort", () => reject(signal.reason))
      )
  )
  render(<Client messages={messages} lang="en" />)
  select(source("Old clip.wma"))
  fireEvent.error(document.querySelector("audio")!)
  expect(screen.getByText(messages.previewUnavailable)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.export }))
  await waitFor(() => expect(engine).toHaveBeenCalledOnce())

  select(source("New clip.wav"))
  expect(engine.mock.calls[0]![2].aborted).toBe(true)
  expect(screen.queryByText(messages.previewUnavailable)).toBeNull()
  expect(screen.getByRole("button", { name: messages.export })).toBeTruthy()
  expect(HTMLMediaElement.prototype.pause).toHaveBeenCalledOnce()
})
