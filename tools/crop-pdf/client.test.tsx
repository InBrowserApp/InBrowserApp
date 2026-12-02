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

function pick(container: HTMLElement, name: string) {
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["pdf"], name)] },
  })
}

async function load() {
  openDocument.mockResolvedValue({ numPages: 2 })
  previewPage.mockImplementation(async () => ({
    view: { width: 200, height: 300 },
    canvas: document.createElement("canvas"),
    content: { x: 20, y: 30, width: 120, height: 160 },
  }))
  const { container } = render(<CropPdf lang="en" messages={messages} />)
  pick(container, "report.pdf")
  await screen.findByRole("img", { name: "Page 1 of 2" })
  return container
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
  const page = screen.getByRole("spinbutton", { name: messages.pageNumber })
  fireEvent.change(page, { target: { value: "2" } })
  fireEvent.keyDown(page, { key: "Enter" })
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

test("keeps the active page and crop settings through a failed replacement", async () => {
  const container = await load()
  fireEvent.click(screen.getByRole("button", { name: messages.next }))
  await screen.findByRole("img", { name: "Page 2 of 2" })
  fireEvent.change(screen.getByLabelText(messages.padding), {
    target: { value: "8" },
  })
  let rejectReplacement!: (reason: Error) => void
  openDocument.mockReturnValueOnce(
    new Promise((_, reject) => {
      rejectReplacement = reject
    })
  )
  pick(container, "broken.pdf")
  await screen.findByText(messages.opening)
  expect(screen.getByRole("img", { name: "Page 2 of 2" })).toBeTruthy()
  rejectReplacement(new Error("Unreadable PDF"))
  await screen.findByText(messages.openError)
  expect(screen.getByText("report.pdf")).toBeTruthy()
  expect(screen.getByLabelText<HTMLInputElement>(messages.padding).value).toBe(
    "8"
  )
  const active = openDocument.mock.calls[0]![1] as AbortSignal
  expect(active.aborted).toBe(false)
  expect(
    screen.getByRole<HTMLButtonElement>("button", { name: messages.download })
      .disabled
  ).toBe(false)

  openDocument.mockResolvedValueOnce({ numPages: 3 })
  pick(container, "replacement.pdf")
  await screen.findByRole("img", { name: "Page 1 of 3" })
  expect(screen.getByText("replacement.pdf")).toBeTruthy()
  expect(active.aborted).toBe(true)
  expect(screen.queryByText(messages.openError)).toBeNull()
})
