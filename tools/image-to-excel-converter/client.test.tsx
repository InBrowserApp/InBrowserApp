import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import Client from "./client"
import messages from "./messages/en.json"

const { recognizeTable, downloadBlob, makeWorkbook } = vi.hoisted(() => ({
  recognizeTable: vi.fn(),
  downloadBlob: vi.fn(),
  makeWorkbook: vi.fn(),
}))
vi.mock("./recognize", () => ({ recognizeTable }))
vi.mock("./core/workbook", () => ({ makeWorkbook }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob }))

const input = new File(["image"], "quote.jpeg", { type: "image/jpeg" })
const workbook = new Blob(["xlsx"])
const sample = [
  ["Item", "Qty", "Price"],
  ["Desk\nlamp", "2", "45.00"],
]

function choose(file: File) {
  fireEvent.change(document.querySelector('input[type="file"]')!, {
    target: { files: [file] },
  })
}

function start() {
  fireEvent.click(screen.getByRole("button", { name: messages.recognize }))
}

beforeEach(() => {
  vi.resetAllMocks()
  recognizeTable.mockResolvedValue(sample)
  makeWorkbook.mockReturnValue(workbook)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

it("edits recognized cells, adds cells and exports with the image basename", async () => {
  render(<Client lang="en" messages={messages} />)
  choose(input)
  start()
  const price = await screen.findByRole("textbox", { name: "Cell C2" })
  expect(
    (screen.getByRole("textbox", { name: "Cell A2" }) as HTMLTextAreaElement)
      .value
  ).toBe("Desk\nlamp")
  fireEvent.change(price, { target: { value: "46.25" } })
  fireEvent.click(screen.getByRole("button", { name: messages.addColumn }))
  fireEvent.click(screen.getByRole("button", { name: messages.addRow }))
  fireEvent.change(screen.getByRole("textbox", { name: "Cell D3" }), {
    target: { value: "Total" },
  })
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(workbook, "quote.xlsx")
  )
  expect(makeWorkbook).toHaveBeenCalledWith([
    ["Item", "Qty", "Price", ""],
    ["Desk\nlamp", "2", "46.25", ""],
    ["", "", "", "Total"],
  ])
})

it("keeps edited values when re-recognition or download fails", async () => {
  render(<Client lang="en" messages={messages} />)
  choose(input)
  start()
  const quantity = await screen.findByRole("textbox", { name: "Cell B2" })
  fireEvent.change(quantity, { target: { value: "3" } })
  recognizeTable.mockRejectedValueOnce(new Error("OCR failed"))
  start()
  await screen.findByText(messages.recognitionFailed)
  makeWorkbook.mockImplementationOnce(() => {
    throw new Error("Download failed")
  })
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  await screen.findByRole("alert", { name: "" })
  expect(screen.getByText(messages.downloadFailed)).toBeTruthy()
  expect((quantity as HTMLTextAreaElement).value).toBe("3")
})

it("discards late OCR work when the image changes and can retry an empty result", async () => {
  let complete!: (rows: string[][]) => void
  recognizeTable.mockImplementationOnce((_file, _lang, _signal, progress) => {
    progress(0.5)
    return new Promise<string[][]>((resolve) => {
      complete = resolve
    })
  })
  render(<Client lang="en" messages={messages} />)
  choose(input)
  start()
  await screen.findByRole("progressbar", { name: messages.recognizing })
  choose(new File(["next"], "other.png", { type: "image/png" }))
  await act(async () => complete(sample))
  expect(screen.queryByRole("table")).toBeNull()
  recognizeTable.mockResolvedValueOnce([])
  start()
  await screen.findByText(messages.emptyResult)
  start()
  await screen.findByRole("table", { name: messages.result })
})

it("recovers from an unavailable example and recognizes it using English", async () => {
  vi.stubGlobal(
    "fetch",
    vi
      .fn()
      .mockResolvedValueOnce({ ok: false })
      .mockResolvedValueOnce({
        ok: true,
        blob: async () => new Blob(["image"]),
      })
  )
  render(<Client lang="zh-CN" messages={messages} />)
  const action = screen.getByRole("button", { name: messages.example })
  fireEvent.click(action)
  await screen.findByText(messages.exampleFailed)
  fireEvent.click(action)
  await screen.findByRole("table", { name: messages.result })
  expect(recognizeTable).toHaveBeenCalledWith(
    expect.objectContaining({ name: "sample-quote.png" }),
    "eng",
    expect.any(AbortSignal),
    expect.any(Function)
  )
})
