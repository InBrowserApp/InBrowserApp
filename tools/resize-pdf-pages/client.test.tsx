import { cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import ResizePdf from "./client"
import messages from "./messages/en.json"

const { openDocument, previewPage, resizePdf, downloadBlob } = vi.hoisted(
  () => ({
    openDocument: vi.fn(),
    previewPage: vi.fn(),
    resizePdf: vi.fn(),
    downloadBlob: vi.fn(),
  })
)
vi.mock("./pdf", () => ({ openDocument, previewPage, resizePdf }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

test("downloads a custom paper size for the selected page", async () => {
  openDocument.mockResolvedValue({ numPages: 2 })
  previewPage.mockImplementation(async () => ({
    view: { width: 200, height: 300 },
    canvas: document.createElement("canvas"),
  }))
  const result = new Blob(["resized PDF"])
  resizePdf.mockResolvedValue(result)
  const { container } = render(<ResizePdf lang="en" messages={messages} />)
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["source"], "report.pdf")] },
  })
  await screen.findByRole("img", { name: "Page 1 of 2" })
  const jump = screen.getByLabelText(messages.pageNumber)
  fireEvent.change(jump, { target: { value: "2" } })
  fireEvent.keyDown(jump, { key: "Enter" })
  await screen.findByRole("img", { name: "Page 2 of 2" })
  fireEvent.change(screen.getByLabelText(messages.paperSize), {
    target: { value: "custom" },
  })
  fireEvent.change(screen.getByLabelText(messages.units), {
    target: { value: "in" },
  })
  const width = screen.getByLabelText(messages.width)
  const height = screen.getByLabelText(messages.height)
  const download = screen.getByRole("button", { name: messages.download })
  fireEvent.change(width, { target: { value: "0" } })
  expect(download.hasAttribute("disabled")).toBe(true)
  const hint = screen.getByText(messages.positiveDimension)
  expect(width.getAttribute("aria-invalid")).toBe("true")
  expect(width.getAttribute("aria-describedby")).toBe(hint.id)
  expect(height.getAttribute("aria-invalid")).toBeNull()
  expect(screen.queryByRole("img", { name: "Page 2 of 2" })).toBeNull()
  fireEvent.change(width, { target: { value: "5.5" } })
  fireEvent.change(height, {
    target: { value: "8.25" },
  })
  expect(screen.queryByText(messages.positiveDimension)).toBeNull()
  fireEvent.change(screen.getByLabelText(messages.applyTo), {
    target: { value: "currentPage" },
  })
  expect(screen.getByText("5.5 × 8.25 in")).toBeDefined()
  fireEvent.click(download)
  await screen.findByText(messages.done)
  expect(resizePdf).toHaveBeenCalledExactlyOnceWith(
    expect.any(File),
    { paper: "custom", size: { width: 396, height: 594 } },
    2,
    expect.any(AbortSignal)
  )
  expect(downloadBlob).toHaveBeenCalledExactlyOnceWith(
    result,
    "report-resized.pdf"
  )
})
