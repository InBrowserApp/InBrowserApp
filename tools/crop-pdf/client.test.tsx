import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import CropPdf from "./client"
import messages from "./messages/en.json"

const { openDocument, previewPage, cropPdf, downloadBlob } = vi.hoisted(() => ({
  openDocument: vi.fn(),
  previewPage: vi.fn(),
  cropPdf: vi.fn(),
  downloadBlob: vi.fn(),
}))
vi.mock("./pdf", () => ({ openDocument, previewPage, cropPdf }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob }))

async function load() {
  openDocument.mockResolvedValue({ numPages: 2 })
  previewPage.mockImplementation(async () => ({
    view: { width: 200, height: 300 },
    canvas: document.createElement("canvas"),
    content: { x: 20, y: 30, width: 120, height: 160 },
  }))
  const { container } = render(<CropPdf lang="en" messages={messages} />)
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["pdf"], "report.pdf")] },
  })
  await screen.findByRole("img", { name: "Page 1 of 2" })
}

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

test("downloads the current page crop with that page's preview", async () => {
  const file = new Blob(["cropped PDF"])
  cropPdf.mockResolvedValue(file)
  await load()
  const download = screen.getByRole("button", { name: messages.download })
  expect(download.hasAttribute("disabled")).toBe(false)
  expect(screen.getByText(messages.croppedSize)).toBeDefined()
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  await screen.findByRole("img", { name: "Page 2 of 2" })
  fireEvent.change(screen.getByLabelText(messages.applyTo), {
    target: { value: "currentPage" },
  })
  fireEvent.click(download)
  await screen.findByText(messages.done)
  expect(cropPdf).toHaveBeenCalledExactlyOnceWith(
    expect.any(File),
    expect.any(Object),
    { mode: "auto", padding: expect.any(Number) },
    2,
    expect.objectContaining({ pageNumber: 2 }),
    expect.any(AbortSignal),
    expect.any(Function)
  )
  expect(downloadBlob).toHaveBeenCalledExactlyOnceWith(
    file,
    "report-cropped.pdf"
  )
})
