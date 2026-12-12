import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import PdfSplitterClient from "./client"
import messagesCatalog from "./messages/en.json"
import meta from "./meta/en.json"
import { inspectPdfFile } from "./core/pdf-document"
import type { Reply } from "./workers/split-pdf.worker"

import type { PdfSplitterMessages } from "./client/types"

vi.mock("./core/pdf-document", async (importOriginal) => {
  const actual = await importOriginal<typeof import("./core/pdf-document")>()

  return {
    ...actual,
    inspectPdfFile: vi.fn(),
  }
})

class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  onmessage!: (event: { data: Reply }) => void
  onerror!: () => void
  terminate = vi.fn()
  postMessage = vi.fn()
  reply(data: Reply) {
    act(() => this.onmessage({ data }))
  }
}
const zip = {
  blob: new Blob(["zip"]),
  kind: "zip" as const,
  filename: "sample-split.zip",
  fileCount: 2,
}

vi.mock("./client/use-pdf-page-previews", () => ({
  usePdfPagePreviews: () => ({}),
}))

const messages: PdfSplitterMessages = {
  meta,
  ...messagesCatalog,
}

function renderClient() {
  render(<PdfSplitterClient messages={messages} />)
}

function getInput() {
  return screen.getByTestId("pdf-splitter-input") as HTMLInputElement
}

beforeEach(() => {
  vi.mocked(inspectPdfFile).mockReset()
  vi.stubGlobal("Worker", TestWorker)
  vi.spyOn(URL, "createObjectURL").mockReturnValue("blob:pdf-splitter-result")
  vi.spyOn(URL, "revokeObjectURL").mockImplementation(() => {})
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.restoreAllMocks()
})

describe("PdfSplitterClient", () => {
  it("renders the upload state before file selection", () => {
    renderClient()

    expect(screen.getByText(messages.dragDropOrClick)).toBeTruthy()
    expect(screen.queryByText(messages.noFileTitle)).toBeNull()
  })

  it("rejects unsupported files before inspection", () => {
    renderClient()
    fireEvent.change(getInput(), {
      target: {
        files: [new File(["text"], "notes.txt", { type: "text/plain" })],
      },
    })

    expect(screen.getByText(messages.unsupportedFile)).toBeTruthy()
    expect(inspectPdfFile).not.toHaveBeenCalled()
  })

  it("loads a PDF and supports range and tile selection", async () => {
    vi.mocked(inspectPdfFile).mockResolvedValue({ bookmarks: [], pageCount: 4 })

    renderClient()
    fireEvent.change(getInput(), {
      target: {
        files: [new File(["pdf"], "sample.pdf", { type: "application/pdf" })],
      },
    })

    expect(await screen.findByText("sample.pdf")).toBeTruthy()
    expect(screen.getAllByText("4 / 4 pages selected").length).toBeGreaterThan(
      0
    )

    fireEvent.change(screen.getByLabelText(messages.rangeLabel), {
      target: { value: "2-3" },
    })
    expect(screen.getAllByText("2 / 4 pages selected").length).toBeGreaterThan(
      0
    )

    fireEvent.click(screen.getByLabelText("Toggle page 4"), {
      shiftKey: true,
    })
    expect(screen.getAllByText("3 / 4 pages selected").length).toBeGreaterThan(
      0
    )

    fireEvent.change(screen.getByLabelText(messages.rangeLabel), {
      target: { value: "5" },
    })
    expect(screen.getByText(messages.rangeOutOfBounds)).toBeTruthy()
  })

  it("generates one selected PDF for download", async () => {
    vi.mocked(inspectPdfFile).mockResolvedValue({ bookmarks: [], pageCount: 2 })

    renderClient()
    fireEvent.change(getInput(), {
      target: {
        files: [new File(["pdf"], "sample.pdf", { type: "application/pdf" })],
      },
    })

    await screen.findByText("sample.pdf")
    fireEvent.click(screen.getByText(messages.generate))

    await waitFor(() => {
      expect(TestWorker.latest.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          outputBaseName: "sample-selected",
          outputMode: "single",
          pages: [1, 2],
          segments: [[1, 2]],
        })
      )
    })

    TestWorker.latest.reply({
      blob: new Blob(["pdf"]),
      kind: "pdf",
      filename: "sample-selected.pdf",
      fileCount: 1,
    })
    const downloadLink = await screen.findByText(messages.downloadPdf)
    expect(downloadLink.closest("a")?.getAttribute("download")).toBe(
      "sample-selected.pdf"
    )
    expect(downloadLink.closest("a")?.getAttribute("href")).toBe(
      "blob:pdf-splitter-result"
    )
  })

  it("generates a ZIP when multiple PDF output is selected", async () => {
    vi.mocked(inspectPdfFile).mockResolvedValue({ bookmarks: [], pageCount: 3 })

    renderClient()
    fireEvent.change(getInput(), {
      target: {
        files: [new File(["pdf"], "sample.pdf", { type: "application/pdf" })],
      },
    })

    await screen.findByText("sample.pdf")
    fireEvent.click(screen.getByText(messages.modeMultiple))
    fireEvent.click(screen.getByText(messages.strategyPages))
    fireEvent.change(screen.getByLabelText(messages.rangeLabel), {
      target: { value: "1,3" },
    })
    fireEvent.click(screen.getByText(messages.generate))

    await waitFor(() => {
      expect(TestWorker.latest.postMessage).toHaveBeenCalledWith(
        expect.objectContaining({
          multipleMode: "pages",
          outputBaseName: "sample-split",
          outputMode: "multiple",
          pages: [1, 3],
          segments: [[1], [3]],
        })
      )
    })

    TestWorker.latest.reply(zip)
    const downloadLink = await screen.findByText(messages.downloadZip)
    expect(downloadLink.closest("a")?.getAttribute("download")).toBe(
      "sample-split.zip"
    )
  })

  it("surfaces inspection and generation errors", async () => {
    vi.mocked(inspectPdfFile).mockRejectedValueOnce(new Error("invalid-pdf"))

    renderClient()
    fireEvent.change(getInput(), {
      target: {
        files: [new File(["pdf"], "bad.pdf", { type: "application/pdf" })],
      },
    })
    expect(await screen.findByText(messages.invalidPdf)).toBeTruthy()

    vi.mocked(inspectPdfFile).mockResolvedValue({ bookmarks: [], pageCount: 1 })

    fireEvent.change(getInput(), {
      target: {
        files: [new File(["pdf"], "sample.pdf", { type: "application/pdf" })],
      },
    })
    await screen.findByText("sample.pdf")
    fireEvent.click(screen.getByText(messages.generate))
    TestWorker.latest.reply("worker-not-supported")
    expect(await screen.findByText(messages.workerUnsupported)).toBeTruthy()
  })
})

it("previews chapter names, stops stale jobs and preserves manual input", async () => {
  vi.mocked(inspectPdfFile).mockResolvedValue({
    pageCount: 8,
    bookmarks: [
      { id: 0, page: 1, title: "Introduction", depth: 0 },
      { id: 1, page: 2, title: "Setup", depth: 1 },
      { id: 2, page: 5, title: "Reference", depth: 0 },
    ],
  })
  renderClient()
  const file = new File(["pdf"], "sample.pdf")
  fireEvent.change(getInput(), { target: { files: [file] } })
  const manual = await screen.findByLabelText(messages.rangeLabel)
  fireEvent.change(manual, { target: { value: "2-3,8" } })
  fireEvent.click(screen.getByText(messages.byBookmarks))
  screen.getByText("02 - Reference.pdf")
  screen.getByText("1–4")
  fireEvent.click(screen.getByText(messages.createZip))
  const stale = TestWorker.latest
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "2" } })
  expect(stale.terminate).toHaveBeenCalledOnce()
  stale.reply(zip)
  expect(screen.queryByText(messages.downloadZip)).toBeNull()
  screen.getByText("02 - Setup.pdf")
  fireEvent.click(screen.getByText(messages.createZip))
  expect(TestWorker.latest.postMessage).toHaveBeenCalledWith(
    expect.objectContaining({
      file,
      segments: [[1], [2, 3, 4], [5, 6, 7, 8]],
      segmentNames: [
        "01 - Introduction.pdf",
        "02 - Setup.pdf",
        "03 - Reference.pdf",
      ],
    })
  )
  TestWorker.latest.reply("zip-failed")
  screen.getByText(messages.zipFailed)
  fireEvent.click(screen.getByText(messages.createZip))
  TestWorker.latest.reply(zip)
  expect(
    screen
      .getByRole("link", { name: messages.downloadZip })
      .getAttribute("download")
  ).toBe("sample-split.zip")
  fireEvent.click(screen.getAllByText(messages.rangeLabel)[0]!)
  expect(screen.getByLabelText(messages.rangeLabel)).toHaveProperty(
    "value",
    "2-3,8"
  )
  expect(screen.queryByText(messages.downloadZip)).toBeNull()
})

it("explains missing or single chapter boundaries and recovers after replacing the PDF", async () => {
  vi.mocked(inspectPdfFile)
    .mockResolvedValueOnce({ pageCount: 3, bookmarks: [] })
    .mockResolvedValueOnce({
      pageCount: 5,
      bookmarks: [{ id: 0, page: 1, depth: 0, title: "Title" }],
    })
  renderClient()
  for (const label of [messages.noBookmarks, messages.singleChapter]) {
    fireEvent.change(getInput(), {
      target: { files: [new File(["data"], "guide.pdf")] },
    })
    fireEvent.click(await screen.findByText(messages.byBookmarks))
    await screen.findByText(label)
    expect(screen.queryByText(messages.createZip)).toBeNull()
  }
})
it("keeps drag and drop, page shortcuts and selection edits available after a worker error", async () => {
  vi.mocked(inspectPdfFile).mockResolvedValue({ pageCount: 5, bookmarks: [] })
  renderClient()
  const drop = screen.getByText(messages.dragDropOrClick)
  fireEvent.dragEnter(drop)
  fireEvent.dragOver(drop, { dataTransfer: {} })
  fireEvent.dragLeave(drop)
  fireEvent.drop(drop, {
    dataTransfer: { files: [new File(["pdf"], "local.pdf")] },
  })
  await screen.findByText(messages.generate)
  fireEvent.click(screen.getByText(messages.selectOdd))
  expect(screen.getByLabelText(messages.rangeLabel)).toHaveProperty(
    "value",
    "1,3,5"
  )
  fireEvent.click(screen.getByText(messages.selectEven))
  expect(screen.getByLabelText(messages.rangeLabel)).toHaveProperty(
    "value",
    "2,4"
  )
  fireEvent.click(screen.getByText(messages.clearSelection))
  expect(screen.getByText(messages.generate).closest("button")?.disabled).toBe(
    true
  )
  fireEvent.click(screen.getByText(messages.selectAll))
  fireEvent.click(screen.getByText(messages.generate))
  act(() => TestWorker.latest.onerror())
  screen.getByText(messages.splitFailed)
  fireEvent.change(screen.getByLabelText(messages.rangeLabel), {
    target: { value: "" },
  })
  expect(screen.queryByText(messages.splitFailed)).toBeNull()
  fireEvent.click(screen.getByText(messages.removeFile))
  screen.getByText(messages.dragDropOrClick)
})
