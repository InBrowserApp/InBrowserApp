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

async function startRange() {
  const { container } = render(<ExtractPdfTables messages={messages} />)
  pick(container)
  await screen.findByRole("img", { name: "Page 1" })
  click("Choose table bounds")
  click(messages.combine)
  expect(screen.queryByText(messages.downloadCsv)).toBeNull()
  return screen.getByRole("spinbutton", { name: messages.lastPage })
}
function nextPage(nextBoxes: TextBox[]) {
  mocks.page.mockResolvedValueOnce({
    canvas: document.createElement("canvas"),
    boxes: nextBoxes,
  })
}
const header = ["Product", "Qty"]
const record = ["Filter", "28"]
test("combines identical selections in order and can restore only the matching first rows", async () => {
  const last = await startRange()
  nextPage(boxes)
  nextPage(boxes.map((b) => (b.text === "Qty" ? { ...b, text: "Total" } : b)))
  click(messages.previewRange)
  const checkbox = await screen.findByRole("checkbox", {
    name: "Skip matching first rows (1)",
  })
  expect(screen.getByText("Pages 1–3 · Rows to export: 5")).toBeTruthy()
  expect(screen.queryByText("Footnote")).toBeNull()
  click(messages.downloadExcel)
  await waitFor(() =>
    expect(mocks.download).toHaveBeenCalledWith(
      expect.any(Blob),
      "Statement-pages-1-3-table.xlsx"
    )
  )
  expect(mocks.export).toHaveBeenCalledWith(
    [header, record, record, ["Product", "Total"], record],
    "xlsx"
  )
  fireEvent.click(checkbox)
  click(messages.downloadCsv)
  await waitFor(() =>
    expect(mocks.export).toHaveBeenCalledWith(
      [header, record, header, record, ["Product", "Total"], record],
      "csv"
    )
  )
  fireEvent.change(last, { target: { value: "2" } })
  expect(screen.queryByRole("checkbox")).toBeNull()
  expect(screen.queryByText(messages.downloadCsv)).toBeNull()
  click(messages.previewRange)
  await screen.findByText("Pages 1–2 · Rows to export: 4")
  expect(screen.getByRole("checkbox")).toHaveProperty("checked", false)
  click("Back to page 1")
  expect(screen.getAllByRole("row")).toHaveLength(2)
})
test("blocks partial downloads on empty or failed pages and retries", async () => {
  await startRange()
  nextPage(boxes)
  nextPage([])
  click(messages.previewRange)
  expect((await screen.findByRole("alert")).textContent).toBe(
    messages.emptyPage.replace("{page}", "3")
  )
  expect(screen.queryByText(messages.downloadExcel)).toBeNull()
  mocks.page.mockRejectedValueOnce(new Error("cannot read"))
  click(messages.previewRange)
  await screen.findByText(messages.failedPage.replace("{page}", "2"))
  click(messages.previewRange)
  await screen.findByText("Pages 1–3 · Rows to export: 4")
})
test("cancels a pending range, ignores late pages and clears the result on divider changes", async () => {
  await startRange()
  let release!: () => void
  mocks.page.mockReturnValueOnce(
    new Promise((resolve) => {
      release = () =>
        resolve({ canvas: document.createElement("canvas"), boxes })
    })
  )
  click(messages.previewRange)
  click(messages.cancel)
  const signal = mocks.page.mock.calls[1]![2] as AbortSignal
  expect(signal.aborted).toBe(true)
  release()
  await screen.findByRole("button", { name: messages.previewRange })
  expect(mocks.page).toHaveBeenCalledTimes(2)
  click(messages.previewRange)
  await screen.findByRole("checkbox")
  screen.getByText(messages.adjustColumns).closest("details")!.open = true
  click("Remove divider 1")
  expect(screen.queryByRole("checkbox")).toBeNull()
  expect(screen.queryByText(messages.downloadCsv)).toBeNull()
  expect(
    screen.getByRole("spinbutton", { name: messages.lastPage })
  ).toHaveProperty("value", "3")
  click(messages.previewRange)
  await screen.findByRole("cell", { name: "Product Qty" })
})
test("exports the full table including rows beyond the initial preview", async () => {
  const last = await startRange()
  fireEvent.change(last, { target: { value: "2" } })
  nextPage(
    Array.from({ length: 105 }, (_, i) => ({
      text: "Item" + i,
      left: 8,
      right: 16,
      y: 6 + i * 0.4,
      height: 0.2,
    }))
  )
  click(messages.previewRange)
  await screen.findByRole("button", { name: messages.showMore })
  expect(screen.queryByText("Item104")).toBeNull()
  click(messages.downloadCsv)
  await waitFor(() => expect(mocks.export).toHaveBeenCalledOnce())
  expect(mocks.export.mock.calls[0]![0]).toHaveLength(107)
  click(messages.showMore)
  screen.getByText("Item104")
})

test("aborts late downloads and resets errors after leaving the combined preview", async () => {
  await startRange()
  click(messages.previewRange)
  await screen.findByRole("checkbox")
  mocks.export.mockRejectedValueOnce(new Error())
  click(messages.downloadCsv)
  await screen.findByRole("alert")
  click("Back to page 1")
  expect(screen.queryByRole("alert")).toBeNull()
  click(messages.combine)
  click(messages.previewRange)
  await screen.findByRole("checkbox")
  let finish!: () => void
  const next = new Promise((resolve) => {
    finish = () => resolve(new Blob())
  })
  mocks.export.mockReturnValueOnce(next)
  click(messages.downloadExcel)
  await waitFor(() => expect(mocks.export).toHaveBeenCalledTimes(2))
  click("Back to page 1")
  finish()
  await next
  expect(mocks.download).not.toHaveBeenCalled()
})
