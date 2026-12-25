import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import QRCode from "qrcode"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { parseBatch } from "./core/batch"
import { buildArchive, draw } from "./core/render"
import Tool from "./client"
import m from "./messages/en.json"

vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
  vi.clearAllMocks()
})
test("keeps literal content and order with safe, distinct filenames", () => {
  expect(
    parseBatch("Desk 7\tA\n\rDesk 7\tA\r\n0003\n ../a:b .\t 004 \n\t你好")
  ).toEqual([
    { name: "001-Desk 7", value: "A" },
    { name: "002-Desk 7", value: "A" },
    { name: "003", value: "0003" },
    { name: "004-.._a_b", value: " 004 " },
    { name: "005", value: "你好" },
  ])
  expect(parseBatch("a\n\nb\t")).toEqual({ error: "columns", line: 3 })
  expect(parseBatch("1\t2\t3")).toEqual({ error: "columns", line: 1 })
  expect(parseBatch("a\n".repeat(500))).toHaveLength(500)
  expect(parseBatch("a\n".repeat(501))).toEqual({ error: "limit", line: 501 })
})
test("validates UTF-8 bytes at the version 40 capacity", () => {
  const max = "字".repeat(777)
  expect(parseBatch(max)).toHaveLength(1)
  expect(parseBatch(max + "a")).toEqual({ error: "long", line: 1 })
})
test("writes SVG with the real encoder, including the largest supported value", async () => {
  const entries = [
    { name: "001", value: "字".repeat(777) },
    { name: "002", value: "<script>" },
  ]
  const progress = vi.fn()
  await buildArchive(entries, "svg", new AbortController().signal, progress)
  expect(progress).toHaveBeenLastCalledWith(2)
  const [files, level] = vi.mocked(createZip).mock.calls[0]!
  expect(level).toBe(6)
  expect(files.map((f) => f.path)).toEqual(["001.svg", "002.svg"])
  const svg = await files[1]!.file!.text()
  expect(svg).toContain("<svg")
  expect(svg).not.toContain("<script>")
})
test("navigates the preview and creates one PNG per row before download", async () => {
  const draw = vi.spyOn(QRCode, "toCanvas").mockResolvedValue(undefined)
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((cb) =>
    cb(new Blob(["png"]))
  )
  const archive = new Blob(["zip"])
  let finish!: (blob: Blob) => void
  const packing = new Promise<Blob>((resolve) => {
    finish = resolve
  })
  vi.mocked(createZip).mockImplementationOnce(
    async (files, _, signal, report) => {
      signal.throwIfAborted()
      report({ path: files[0]!.path, percent: 0 })
      return packing
    }
  )
  render(<Tool lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  expect(screen.getByText("001-Desk 7.png")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.next))
  expect(screen.getByText("002-Desk 8.png")).toBeTruthy()
  fireEvent.click(screen.getByLabelText(m.previous))
  expect(draw).toHaveBeenCalledTimes(3)
  fireEvent.click(screen.getByText(m.download))
  await screen.findByText(m.packing)
  expect(downloadBlob).not.toHaveBeenCalled()
  finish(archive)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(archive, "qr-codes.zip")
  )
  expect(vi.mocked(createZip).mock.calls[0]![0].map((f) => f.path)).toEqual([
    "001-Desk 7.png",
    "002-Desk 8.png",
    "003.png",
  ])
  fireEvent.click(screen.getByText(m.clear))
  const input = screen.getByLabelText(m.input)
  expect(input).toHaveProperty("value", "")
  fireEvent.change(input, { target: { value: "name\t" } })
  expect(screen.getByRole("alert").textContent).toContain("1")
  expect(screen.queryByText(m.empty)).toBeNull()
  expect(screen.getByText(m.download).closest("button")?.disabled).toBe(true)
})
test("cancels generation without offering a partial download", async () => {
  vi.spyOn(QRCode, "toCanvas").mockResolvedValue(undefined)
  render(<Tool lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "svg" } })
  fireEvent.click(screen.getByText(m.download))
  fireEvent.click(screen.getByText(m.cancel))
  await screen.findByText(m.download)
  expect(createZip).not.toHaveBeenCalled()
  expect(downloadBlob).not.toHaveBeenCalled()
  expect(screen.queryByRole("alert")).toBeNull()
})
test("reports a failed PNG export and retains the source for retry", async () => {
  vi.spyOn(QRCode, "toCanvas").mockResolvedValue(undefined)
  vi.spyOn(HTMLCanvasElement.prototype, "toBlob").mockImplementation((cb) =>
    cb(null)
  )
  render(<Tool lang="en" messages={m} />)
  fireEvent.click(screen.getByText(m.example))
  fireEvent.click(screen.getByText(m.download))
  expect(await screen.findByText(m.failed)).toBeTruthy()
  expect(screen.getByLabelText(m.input)).not.toHaveProperty("value", "")
  expect(downloadBlob).not.toHaveBeenCalled()
})
test("never shows a stale QR after a failed preview and recovers on navigation", async () => {
  const renderCode = vi.spyOn(QRCode, "toCanvas").mockResolvedValue(undefined)
  render(<Tool lang="en" messages={m} />)
  const input = screen.getByLabelText(m.input)
  fireEvent.change(input, { target: { value: "A" } })
  expect(screen.queryByLabelText(m.next)).toBeNull()
  fireEvent.change(input, { target: { value: "A\nB" } })
  expect(renderCode).toHaveBeenCalledTimes(1)
  renderCode.mockRejectedValueOnce(new Error("Canvas unavailable"))
  fireEvent.click(screen.getByLabelText(m.next))
  expect(await screen.findByText(m.failed)).toBeTruthy()
  expect(screen.queryByRole("img")).toBeNull()
  fireEvent.click(screen.getByLabelText(m.previous))
  expect(screen.getByRole("img")).toBeTruthy()
  expect(screen.queryByRole("alert")).toBeNull()
})

test("keeps version 37 PNGs at 768 pixels despite fractional module sizes", async () => {
  const canvas = document.createElement("canvas")
  Object.defineProperty(canvas, "getContext", {
    value: () => ({
      createImageData: (w: number, h: number) => ({
        data: new Uint8ClampedArray(w * h * 4),
      }),
      clearRect: vi.fn(),
      putImageData: vi.fn(),
    }),
  })
  await draw(canvas, "a".repeat(1950))
  expect([canvas.width, canvas.height]).toEqual([768, 768])
})
