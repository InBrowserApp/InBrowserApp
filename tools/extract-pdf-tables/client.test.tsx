import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import type { PropsWithChildren } from "react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import ExtractPdfTables from "./client"
import messages from "./messages/en.json"
import type { Area, TextBox } from "./types"

const mocks = vi.hoisted(() => ({
  open: vi.fn(),
  page: vi.fn(),
  grid: vi.fn(),
  export: vi.fn(),
  download: vi.fn(),
}))
vi.mock("./pdf", () => ({ openPdf: mocks.open, readPage: mocks.page }))
vi.mock("./core/grid", () => ({ readGrid: mocks.grid }))
vi.mock("./core/export", () => ({ exportTable: mocks.export }))
vi.mock("@workspace/ui/lib/download-blob", () => ({
  downloadBlob: mocks.download,
}))
vi.mock("@workspace/ui/components/ui/image-crop", () => ({
  ImageCrop: ({
    children,
    onChange,
    onComplete,
  }: PropsWithChildren<{
    onChange: (_pixel: unknown, percent: Area) => void
    onComplete: (_pixel: unknown, percent: Area) => void
  }>) => (
    <>
      {children}
      <button
        type="button"
        onClick={() => {
          const area = { x: 0, y: 5, width: 90, height: 45 }
          onChange(null, area)
          onComplete(null, area)
        }}
      >
        Choose table bounds
      </button>
      <button
        type="button"
        onClick={() => onComplete(null, { x: 0, y: 80, width: 20, height: 10 })}
      >
        Choose blank area
      </button>
      <button
        type="button"
        onClick={() => onComplete(null, { x: 0, y: 0, width: 0, height: 0 })}
      >
        Cancel selection
      </button>
    </>
  ),
}))

const boxes: TextBox[] = [
  { text: "Product", left: 8, right: 20, y: 12, height: 4 },
  { text: "Qty", left: 65, right: 73, y: 12, height: 4 },
  { text: "Filter", left: 8, right: 17, y: 27, height: 4 },
  { text: "28", left: 67, right: 72, y: 27, height: 4 },
  { text: "Footnote", left: 8, right: 17, y: 70, height: 4 },
]

beforeEach(() => {
  mocks.open.mockResolvedValue({ numPages: 3 })
  mocks.page.mockImplementation(async () => ({
    canvas: document.createElement("canvas"),
    boxes,
  }))
  mocks.grid.mockReturnValue({ rows: [], columns: [] })
  mocks.export.mockResolvedValue(new Blob(["table"]))
  vi.spyOn(HTMLCanvasElement.prototype, "getContext").mockReturnValue({
    getImageData: vi.fn(() => ({})),
  } as unknown as CanvasRenderingContext2D)
})

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
  vi.restoreAllMocks()
})

function pick(container: HTMLElement, name = "Statement.PDF") {
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["pdf"], name)] },
  })
}

function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}

test("previews the selected cells and exports both formats with page-specific names", async () => {
  const { container } = render(<ExtractPdfTables messages={messages} />)
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  expect(screen.getByText(messages.previewHint)).toBeTruthy()
  click("Cancel selection")
  expect(screen.queryByRole("table")).toBeNull()
  click("Choose table bounds")
  expect(screen.getAllByRole("row")).toHaveLength(2)
  expect(screen.getByRole("cell", { name: "28" })).toBeTruthy()
  expect(screen.queryByText("Footnote")).toBeNull()
  click(messages.downloadExcel)
  await waitFor(() =>
    expect(mocks.download).toHaveBeenCalledWith(
      expect.any(Blob),
      "Statement-page-1-table.xlsx"
    )
  )
  click(messages.downloadCsv)
  await waitFor(() =>
    expect(mocks.download).toHaveBeenCalledWith(
      expect.any(Blob),
      "Statement-page-1-table.csv"
    )
  )
  expect(mocks.export).toHaveBeenLastCalledWith(
    [
      ["Product", "Qty"],
      ["Filter", "28"],
    ],
    "csv"
  )
})

test("adjusts column dividers and can retry a failed download", async () => {
  const { container } = render(<ExtractPdfTables messages={messages} />)
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  click(messages.wholePage)
  expect(screen.getByText("Footnote")).toBeTruthy()
  container.querySelector("details")!.open = true
  click("Remove divider 1")
  expect(screen.getByRole("cell", { name: "Product Qty" })).toBeTruthy()
  click(messages.addDivider)
  const slider = screen.getByRole("slider", { name: "Divider 1" })
  fireEvent.change(slider, { target: { value: "44" } })
  click(messages.resetColumns)
  expect(screen.getByRole("cell", { name: "Qty" })).toBeTruthy()
  mocks.export.mockRejectedValueOnce(new Error("failed"))
  click(messages.downloadCsv)
  await screen.findByText(messages.exportError)
  click(messages.downloadCsv)
  await waitFor(() => expect(mocks.download).toHaveBeenCalledOnce())
  expect(screen.queryByText(messages.exportError)).toBeNull()
})

test("recovers from an unreadable replacement, blank region, and a scanned page", async () => {
  const { container, unmount } = render(
    <ExtractPdfTables messages={messages} />
  )
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  click("Choose blank area")
  expect(screen.getByText(messages.noCells)).toBeTruthy()
  click("Choose table bounds")
  mocks.open.mockRejectedValueOnce(new Error("invalid PDF"))
  pick(container, "broken.pdf")
  await screen.findByText(messages.openError)
  expect(screen.getByRole("table")).toBeTruthy()
  mocks.page.mockResolvedValueOnce({
    canvas: document.createElement("canvas"),
    boxes: [],
  })
  click(messages.nextPage)
  await screen.findByText(messages.noText)
  expect(screen.queryByRole("button", { name: messages.wholePage })).toBeNull()
  click(messages.previousPage)
  await screen.findByRole("img", { name: "Page 1" })
  expect(screen.queryByRole("table")).toBeNull()
  const signal = mocks.open.mock.calls[0]![1] as AbortSignal
  unmount()
  expect(signal.aborted).toBe(true)
})

test("jumps directly from a failed page and keeps the intended file when a previous request finishes late", async () => {
  let finishFirst!: (result: { numPages: number }) => void
  const old = new Promise<{ numPages: number }>((resolve) => {
    finishFirst = resolve
  })
  const { container } = render(<ExtractPdfTables messages={messages} />)
  mocks.open.mockReturnValueOnce(old)
  pick(container, "old.pdf")
  await screen.findByText(messages.opening)
  mocks.page.mockRejectedValueOnce(new Error("bad page"))
  pick(container, "latest.pdf")
  await screen.findByText(messages.pageError)
  finishFirst({ numPages: 1 })
  expect(screen.queryByText("old.pdf")).toBeNull()
  const number = screen.getByRole("spinbutton", { name: messages.page })
  fireEvent.change(number, { target: { value: "9" } })
  fireEvent.keyDown(number, { key: "Enter" })
  await screen.findByRole("img", { name: "Page 3" })
  click(messages.wholePage)
  fireEvent.blur(number)
  expect(screen.getByRole("table")).toBeTruthy()
  fireEvent.change(number, { target: { value: "" } })
  fireEvent.blur(number)
  expect(screen.getByRole("table")).toBeTruthy()
})
