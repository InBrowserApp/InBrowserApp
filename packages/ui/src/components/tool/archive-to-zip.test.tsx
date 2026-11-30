import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import {
  convertArchive,
  type ZipResult,
} from "@workspace/archive/convert-to-zip"
import { ArchiveError } from "@workspace/archive/types"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { ArchiveToZip, type ArchiveToZipMessages } from "./archive-to-zip"

vi.mock("@workspace/archive/convert-to-zip", () => ({
  convertArchive: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

const archive = new File(["source"], "archive.rar")
const messages: ArchiveToZipMessages = {
  chooseFile: "Choose RAR file",
  changeFile: "Choose another archive",
  dropHint: "or drop it here",
  privacy: "The archive stays on your device during conversion.",
  convert: "Convert to ZIP",
  converting: "Creating ZIP…",
  cancel: "Cancel",
  ready: "ZIP ready",
  files: "Files",
  download: "Download ZIP",
  unsupported: "Choose a RAR archive.",
  unreadable: "Could not read the whole archive.",
  unsafePath: "The archive contains an unsafe path.",
  failed: "Could not create the ZIP. Try again.",
  skipped: "Symbolic links and other special entries were left out.",
}
const output: ZipResult = {
  file: new Blob(["zip"], { type: "application/zip" }),
  name: "archive.zip",
  files: 2,
  skipped: true,
}

it("keeps the selected archive after a failed conversion and downloads the retry", async () => {
  vi.mocked(convertArchive)
    .mockRejectedValueOnce(
      new ArchiveError("archive-read-failed", "decoder error")
    )
    .mockResolvedValueOnce(output)
  const { container } = render(
    <ArchiveToZip format="rar" messages={messages} lang="en" />
  )
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  expect(input.accept).toBe(".rar,application/vnd.rar")
  fireEvent.change(input, { target: { files: [archive] } })
  const convert = screen.getByRole("button", { name: messages.convert })
  fireEvent.click(convert)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.unreadable
  )
  expect(screen.getByText(archive.name)).toBeTruthy()
  convert.focus()
  fireEvent.click(convert)
  await screen.findByRole("heading", { name: messages.ready })
  expect(screen.getByText(messages.skipped)).toBeTruthy()
  const download = screen.getByRole("button", { name: messages.download })
  expect(document.activeElement).toBe(download)
  fireEvent.click(download)
  expect(downloadBlob).toHaveBeenCalledWith(output.file, output.name)
  fireEvent.change(input, {
    target: { files: [new File(["other"], "other.7z")] },
  })
  expect(screen.queryByRole("heading", { name: messages.ready })).toBeNull()
})

it("cancels and ignores completion from the old job", async () => {
  let complete!: (result: ZipResult) => void
  vi.mocked(convertArchive).mockImplementationOnce(
    (_file, _format, _signal, onProgress) =>
      new Promise((resolve) => {
        onProgress(0.4)
        complete = resolve
      })
  )
  const { container } = render(
    <ArchiveToZip format="rar" messages={messages} lang="en" />
  )
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(input, { target: { files: [archive] } })
  const convert = screen.getByRole("button", { name: messages.convert })
  fireEvent.click(convert)
  const progress = await screen.findByRole("progressbar", {
    name: messages.converting,
  })
  expect(progress.getAttribute("aria-valuenow")).toBe("40")
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(vi.mocked(convertArchive).mock.calls[0]![2].aborted).toBe(true)
  expect(document.activeElement).toBe(convert)
  await act(async () => complete(output))
  expect(screen.queryByRole("heading", { name: messages.ready })).toBeNull()
})

it("offers only 7z in the picker and passes that format to the converter", async () => {
  vi.mocked(convertArchive).mockRejectedValueOnce(
    new ArchiveError("unsupported-format", "format error")
  )
  const copy = {
    ...messages,
    chooseFile: "Choose 7z file",
    unsupported: "Choose a 7z archive.",
  }
  const { container } = render(
    <ArchiveToZip format="7z" messages={copy} lang="en" />
  )
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  expect(input.accept).toBe(".7z,application/x-7z-compressed")
  fireEvent.change(input, { target: { files: [archive] } })
  fireEvent.click(screen.getByRole("button", { name: copy.convert }))
  expect((await screen.findByRole("alert")).textContent).toBe(copy.unsupported)
  expect(convertArchive).toHaveBeenCalledWith(
    archive,
    "7z",
    expect.any(AbortSignal),
    expect.any(Function)
  )
})
