import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { convertArchive } from "./convert"
import messages from "./messages/en.json"
import { ConversionError } from "./types"
import type { ZipResult } from "./types"

vi.mock("./convert", () => ({ convertArchive: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

const archive = new File(["source"], "archive.rar")
const output: ZipResult = {
  file: new Blob(["zip"], { type: "application/zip" }),
  name: "archive.zip",
  files: 2,
  skipped: true,
}

it("keeps the selected archive after a failed conversion and downloads the retry", async () => {
  vi.mocked(convertArchive)
    .mockRejectedValueOnce(new ConversionError("unreadable"))
    .mockResolvedValueOnce(output)
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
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
    (_file, _signal, onProgress) =>
      new Promise((resolve) => {
        onProgress(0.4)
        complete = resolve
      })
  )
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(input, { target: { files: [archive] } })
  const convert = screen.getByRole("button", { name: messages.convert })
  fireEvent.click(convert)
  const progress = await screen.findByRole("progressbar", {
    name: messages.converting,
  })
  expect(progress.getAttribute("aria-valuenow")).toBe("40")
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(vi.mocked(convertArchive).mock.calls[0]![1].aborted).toBe(true)
  expect(document.activeElement).toBe(convert)
  await act(async () => complete(output))
  expect(screen.queryByRole("heading", { name: messages.ready })).toBeNull()
})
