import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"

import PdfTilerClient from "./client"
import { toPoints } from "./core/layout"
import messages from "./messages/en.json"
import type { Request, Response } from "./worker-client"

const { mockOpen, mockRender, mockDestroy, mockCancel, mockGetPage } =
  vi.hoisted(() => ({
    mockOpen: vi.fn(),
    mockRender: vi.fn(),
    mockDestroy: vi.fn(),
    mockCancel: vi.fn(),
    mockGetPage: vi.fn(),
  }))

vi.mock("@workspace/pdf-reader/document", () => ({ openPdfDocument: mockOpen }))
vi.mock("pdfjs-dist", () => ({ AnnotationMode: { DISABLE: 0 } }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

const actions: Array<(request: Request) => Response | Error> = []
const terminate = vi.fn()
const result = new Blob(["print"], { type: "application/pdf" })
const pages = [
  { width: toPoints(841), height: toPoints(1189) },
  { width: toPoints(100), height: toPoints(120) },
]

beforeEach(() => {
  mockDestroy.mockResolvedValue(undefined)
  mockOpen.mockReturnValue({
    promise: Promise.resolve({ getPage: mockGetPage }),
    destroy: mockDestroy,
  })
  mockRender.mockReturnValue({
    promise: Promise.resolve(undefined),
    cancel: mockCancel,
  })
  mockGetPage.mockResolvedValue({
    getViewport: ({ scale }: { scale: number }) => ({
      width: 300 * scale,
      height: 400 * scale,
    }),
    render: mockRender,
  })
  vi.stubGlobal(
    "Worker",
    class {
      onmessage?: (event: MessageEvent<Response>) => unknown
      onerror?: (event: Error) => unknown
      terminate = terminate

      postMessage(message: Request) {
        const response = actions.shift()!(message)
        queueMicrotask(() => {
          if (response instanceof Error) this.onerror?.(response)
          else this.onmessage?.(new MessageEvent("message", { data: response }))
        })
      }
    }
  )
})

afterEach(() => {
  cleanup()
  actions.length = 0
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

function choose(name: string, element: HTMLInputElement) {
  const file = new File(["pdf"], name, { type: "application/pdf" })
  fireEvent.change(element, { target: { files: [file] } })
  return file
}

test("loads the artwork once, updates the sheet preview and exports custom paper settings", async () => {
  const { container } = render(<PdfTilerClient messages={messages} lang="en" />)
  actions.push((request) => {
    expect(request.file?.name).toBe("A0 pattern.pdf")
    return { pages }
  })
  choose("A0 pattern.pdf", container.querySelector("input[type=file]")!)
  await screen.findByText("A0 pattern.pdf")
  await waitFor(() => expect(mockRender).toHaveBeenCalledTimes(1))
  expect(screen.getByText("27")).toBeTruthy()
  expect(screen.getByText("5 × 5")).toBeTruthy()

  fireEvent.change(screen.getByLabelText(messages.previewPage), {
    target: { value: "1" },
  })
  await waitFor(() => expect(mockGetPage).toHaveBeenLastCalledWith(2))
  expect(mockCancel).toHaveBeenCalled()
  expect(screen.getByText("1 × 1")).toBeTruthy()
  fireEvent.change(screen.getByLabelText(messages.orientation), {
    target: { value: "landscape" },
  })
  fireEvent.change(screen.getByLabelText(messages.paper), {
    target: { value: "custom" },
  })
  fireEvent.change(screen.getByLabelText(messages.width), {
    target: { value: "" },
  })
  expect(screen.getByRole("alert").textContent).toBe(messages.invalidSettings)
  expect(
    (
      screen.getByRole("button", {
        name: messages.download,
      }) as HTMLButtonElement
    ).disabled
  ).toBe(true)
  fireEvent.change(screen.getByLabelText(messages.width), {
    target: { value: "300.5" },
  })
  fireEvent.change(screen.getByLabelText(messages.height), {
    target: { value: "260" },
  })
  fireEvent.change(screen.getByLabelText(messages.overlap), {
    target: { value: "9" },
  })
  fireEvent.change(screen.getByLabelText(messages.margin), {
    target: { value: "7" },
  })
  fireEvent.click(screen.getByLabelText(messages.calibration))
  fireEvent.click(screen.getByLabelText(messages.marks))
  fireEvent.click(screen.getByLabelText(messages.labels))
  expect(screen.queryByText(messages.testTip)).toBeNull()
  expect(mockOpen).toHaveBeenCalledTimes(1)

  actions.push((request) => {
    expect(request.settings).toMatchObject({
      paper: "custom",
      width: "300.5",
      height: "260",
      margin: "7",
      overlap: "9",
      marks: false,
      labels: false,
      calibration: false,
    })
    return { pdf: result }
  })
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  await screen.findByText(messages.generating)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(result, "A0 pattern-print.pdf")
  )
})

test("keeps the previous source and settings after a failed replacement or download", async () => {
  const { container } = render(<PdfTilerClient messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>("input[type=file]")!
  const pick = screen.getByRole("button", { name: messages.choosePdf })
  const open = vi.spyOn(input, "click").mockImplementation(() => {})
  fireEvent.click(pick)
  expect(open).toHaveBeenCalled()

  actions.push(() => ({ error: "invalidPdf" }))
  choose("bad.pdf", input)
  await screen.findByRole("status")
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidPdf
  )

  actions.push(() => ({ pages: [pages[0]!] }))
  choose("good.PDF", input)
  await screen.findByText("good.PDF")
  fireEvent.click(screen.getByRole("button", { name: messages.changePdf }))
  expect(open).toHaveBeenCalledTimes(2)
  fireEvent.change(screen.getByLabelText(messages.paper), {
    target: { value: "A3" },
  })

  actions.push(() => new Error("The worker crashed"))
  choose("broken.pdf", input)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.invalidPdf
  )
  expect(screen.getByText("good.PDF")).toBeTruthy()
  expect(
    (screen.getByLabelText(messages.paper) as HTMLSelectElement).value
  ).toBe("A3")

  const button = screen.getByRole("button", { name: messages.download })
  actions.push(() => ({ error: "failed" }))
  fireEvent.click(button)
  expect((await screen.findByRole("alert")).textContent).toBe(messages.failed)
  actions.push(() => new Error("Download error"))
  fireEvent.click(button)
  await waitFor(() =>
    expect(screen.getByRole("alert").textContent).toBe(messages.failed)
  )

  actions.push(() => ({ pages }))
  choose("another.pdf", input)
  await screen.findByText("another.pdf")
  expect(terminate).toHaveBeenCalled()
})
