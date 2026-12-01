import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import PrinterTestPageGenerator from "./client"
import messages from "./messages/en.json"

const mocks = vi.hoisted(() => ({
  create: vi.fn(),
  open: vi.fn(),
  getPage: vi.fn(),
  destroy: vi.fn(),
  render: vi.fn(),
  cancel: vi.fn(),
  download: vi.fn(),
}))
vi.mock("./core/test-page", () => ({ createTestPage: mocks.create }))
vi.mock("@workspace/pdf-reader/document", () => ({
  openPdfDocument: mocks.open,
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({
  downloadBlob: mocks.download,
}))

const title = "Printer Test Page Generator"

beforeEach(() => {
  vi.resetAllMocks()
  mocks.create.mockResolvedValue(new Uint8Array([7, 8, 9]))
  mocks.destroy.mockResolvedValue(undefined)
  mocks.getPage.mockResolvedValue({
    getViewport: () => ({ width: 750, height: 1060 }),
    render: mocks.render,
  })
  mocks.open.mockImplementation(() => ({
    promise: Promise.resolve({ getPage: mocks.getPage }),
    destroy: mocks.destroy,
  }))
  mocks.render.mockImplementation(() => ({
    promise: Promise.resolve(),
    cancel: mocks.cancel,
  }))
})
afterEach(cleanup)

function launch() {
  render(<PrinterTestPageGenerator title={title} messages={messages} />)
  return {
    paper: screen.getByLabelText(messages.paper),
    mode: screen.getByLabelText(messages.mode),
    download: screen.getByRole("button", {
      name: messages.download,
    }) as HTMLButtonElement,
  }
}

describe("printer test page UI", () => {
  it("renders and downloads the selected page without sharing the worker's bytes", async () => {
    const { paper, mode, download } = launch()
    expect(download.disabled).toBe(true)
    await screen.findByRole("img", { name: messages.preview })
    expect(mocks.create).toHaveBeenCalledWith("a4", "color", title)
    fireEvent.change(paper, { target: { value: "letter" } })
    fireEvent.change(mode, { target: { value: "grayscale" } })
    await screen.findByRole("img", { name: messages.preview })
    expect(mocks.create).toHaveBeenLastCalledWith("letter", "grayscale", title)
    fireEvent.click(download)
    const [file, name] = mocks.download.mock.calls[0]!
    expect(name).toBe("printer-test-page-letter-grayscale.pdf")
    expect(file.type).toBe("application/pdf")
    expect([...new Uint8Array(await file.arrayBuffer())]).toEqual([7, 8, 9])
    expect(mocks.open.mock.calls[0]![0]).not.toBe(
      await mocks.create.mock.results[0]!.value
    )
    expect(mocks.destroy).toHaveBeenCalled()
  })

  it("recovers from generation failure and keeps the PDF usable if preview fails", async () => {
    mocks.create.mockRejectedValueOnce(new Error("Generation failed"))
    mocks.getPage.mockRejectedValueOnce(new Error("Render failed"))
    launch()
    expect((await screen.findByRole("alert")).textContent).toBe(
      messages.generationFailed
    )
    fireEvent.click(screen.getByRole("button", { name: messages.retry }))
    await screen.findByText(messages.previewFailed)
    fireEvent.click(screen.getByRole("button", { name: messages.download }))
    expect(mocks.download).toHaveBeenCalled()
  })

  it("cancels rendering when settings change and shows the new result", async () => {
    let rejectRender!: (reason: Error) => void
    const oldRender = new Promise<void>((_resolve, reject) => {
      rejectRender = reject
    })
    mocks.render.mockReturnValueOnce({
      promise: oldRender,
      cancel: mocks.cancel,
    })
    const { paper } = launch()
    await waitFor(() => expect(mocks.render).toHaveBeenCalledOnce())
    fireEvent.change(paper, { target: { value: "letter" } })
    expect(mocks.cancel).toHaveBeenCalledOnce()
    await act(async () => rejectRender(new Error("Cancelled")))
    await screen.findByRole("img", { name: messages.preview })
    expect(screen.queryByText(messages.previewFailed)).toBeNull()
  })

  it("waits for the current PDF when the paper selection returns to A4", async () => {
    const { paper, download } = launch()
    await screen.findByRole("img", { name: messages.preview })
    let resolveLetter!: (bytes: Uint8Array) => void
    let resolveA4!: (bytes: Uint8Array) => void
    mocks.create
      .mockReturnValueOnce(
        new Promise<Uint8Array>((resolve) => {
          resolveLetter = resolve
        })
      )
      .mockReturnValueOnce(
        new Promise<Uint8Array>((resolve) => {
          resolveA4 = resolve
        })
      )

    fireEvent.change(paper, { target: { value: "letter" } })
    await waitFor(() => expect(mocks.create).toHaveBeenCalledTimes(2))
    fireEvent.change(paper, { target: { value: "a4" } })
    expect(download.disabled).toBe(true)
    expect(screen.queryByRole("img", { name: messages.preview })).toBeNull()
    await waitFor(() => expect(mocks.create).toHaveBeenCalledTimes(3))

    await act(async () => resolveLetter(new Uint8Array([99])))
    expect(download.disabled).toBe(true)
    expect(mocks.open).toHaveBeenCalledOnce()
    await act(async () => resolveA4(new Uint8Array([42])))
    await screen.findByRole("img", { name: messages.preview })
    fireEvent.click(download)
    const [file, name] = mocks.download.mock.calls[0]!
    expect(name).toBe("printer-test-page-a4-color.pdf")
    expect([...new Uint8Array(await file.arrayBuffer())]).toEqual([42])
  })
})
