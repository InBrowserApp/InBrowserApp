import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"

import { openReader } from "@workspace/pdf-reader"
import type { Reader } from "@workspace/pdf-reader"

import messages from "./messages/en.json"
import { PdfPreview } from "./preview"

vi.mock("@workspace/pdf-reader", () => ({ openReader: vi.fn() }))

const file = new Blob(["%PDF"], { type: "application/pdf" })

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

test("opens the downloadable PDF and navigates its pages", async () => {
  const page = vi.fn()
  const zoom = vi.fn()
  let signal: AbortSignal | undefined
  vi.mocked(openReader).mockImplementation(async (options) => {
    expect(options.file).toBe(file)
    options.onChange({ page: 1, total: 3 })
    signal = options.signal
    return { page, zoom } as unknown as Reader
  })
  const { unmount } = render(
    <PdfPreview file={file} messages={messages.preview} />
  )
  expect(screen.getByText(messages.preview.loading)).toBeTruthy()
  const next = await screen.findByRole("button", {
    name: messages.preview.next,
  })
  expect(zoom).toHaveBeenCalledWith("page-fit")
  expect(screen.getByText("of 3")).toBeTruthy()
  fireEvent.click(next)
  expect(page).toHaveBeenCalledWith(2)
  unmount()
  expect(signal?.aborted).toBe(true)
})

test("offers a recovery message when the PDF cannot be previewed", async () => {
  vi.mocked(openReader).mockRejectedValue(new Error("PDF decode failed"))
  const { rerender } = render(
    <PdfPreview file={file} messages={messages.preview} />
  )
  expect(await screen.findByText(messages.preview.failed)).toBeTruthy()
  const nextFile = new Blob(["%PDF next"], { type: "application/pdf" })
  vi.mocked(openReader).mockImplementation(async (options) => {
    act(() => options.onError())
    return { zoom: vi.fn() } as unknown as Reader
  })
  rerender(
    <PdfPreview key="next" file={nextFile} messages={messages.preview} />
  )
  await waitFor(() => expect(openReader).toHaveBeenCalledTimes(2))
  expect(screen.getByText(messages.preview.failed)).toBeTruthy()
})
