import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { convertBatch } from "./media"
import messages from "./messages/en.json"

vi.mock("./media", () => ({ convertBatch: vi.fn() }))
vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const convert = vi.mocked(convertBatch)
const file = (name: string) => new File(["audio"], name)
const add = (...files: File[]) => {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files },
  })
}
const choose = (name: string, value: string) => {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

test("converts multiple formats, displays successes beside a failed source, and downloads only successful outputs", async () => {
  const first = file("Phone memo.mp3")
  const second = file("Old archive.mp3")
  convert.mockImplementation(async (_, __, ___, ____, onStart, onResult) => {
    onStart(0)
    onResult(0, first)
    onStart(1)
    onResult(1, null)
    onStart(2)
    onResult(2, second)
  })
  const zipped = new Blob(["zip"])
  vi.mocked(createZip).mockResolvedValue(zipped)
  render(<Client messages={messages} lang="en" />)
  expect(screen.getByRole("button", { name: messages.convert })).toHaveProperty(
    "disabled",
    true
  )
  add(file("Phone memo.m4a"), file("Damaged.wav"), file("Old archive.wma"))
  choose(messages.bitrate, "96")
  fireEvent.click(screen.getByRole("button", { name: messages.convert }))

  await screen.findByText(messages.converted)
  expect(screen.getByText(messages.fileFailed)).toBeTruthy()
  expect(screen.getByText(first.name)).toBeTruthy()
  expect(convert.mock.calls[0]!.slice(1, 3)).toEqual(["mp3", 96])

  choose(messages.outputFormat, "flac")
  expect(screen.queryByLabelText(messages.bitrate)).toBeNull()
  expect(screen.getByText(first.name)).toBeTruthy()
  fireEvent.click(
    screen.getAllByRole("button", { name: messages.download, exact: true })[0]!
  )
  expect(downloadBlob).toHaveBeenCalledWith(first, first.name)

  fireEvent.click(screen.getByRole("button", { name: messages.downloadZip }))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(zipped, "converted-audio.zip")
  )
  expect(createZip).toHaveBeenCalledWith(
    [
      { path: first.name, file: first },
      { path: second.name, file: second },
    ],
    0,
    expect.any(AbortSignal),
    expect.any(Function)
  )
})

test("limits Opus to its available bitrate and cancels without clearing the source files", async () => {
  convert.mockImplementation(
    (_, __, ___, signal) =>
      new Promise((_, reject) =>
        signal.addEventListener("abort", () => reject(signal.reason))
      )
  )
  render(<Client messages={messages} lang="en" />)
  add(file("Speech.wav"))
  choose(messages.bitrate, "320")
  choose(messages.outputFormat, "opus")
  expect(screen.getByLabelText(messages.bitrate)).toHaveProperty("value", "256")
  fireEvent.click(screen.getByRole("button", { name: messages.convert }))
  await waitFor(() => expect(convert).toHaveBeenCalledOnce())
  expect(convert.mock.calls[0]!.slice(1, 3)).toEqual(["opus", 256])
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(
    await screen.findByRole("button", { name: messages.convert })
  ).toBeTruthy()
  expect(screen.getByText("Speech.wav")).toBeTruthy()
})
