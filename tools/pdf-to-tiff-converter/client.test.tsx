import { act, cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, vi, expect, it } from "vitest"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
import { convert } from "./convert"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("./convert", () => ({ convert: vi.fn() }))
vi.mock("@workspace/pdf-reader/editing", () => ({ openEditablePdf: vi.fn() }))
vi.mock("@tool/pdf-to-grayscale/preview", () => ({
  PreviewPage: ({ label }: { label: string }) => <span>{label}</span>,
}))
afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})
function setup(total = 4) {
  const { container } = render(<Client lang="en" messages={m} />)
  vi.mocked(openEditablePdf).mockResolvedValue({
    numPages: total,
  } as PDFDocumentProxy)
  return (content = "pdf") =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([content], "test.PDF")] },
    })
}
function press(label: string) {
  fireEvent.click(screen.getByText(label))
}
function range(value: string) {
  fireEvent.change(screen.getByRole("textbox"), { target: { value } })
}
it("previews the first selected page, normalizes ranges and expires downloads", async () => {
  setup()()
  await screen.findByText("Preview of page 1")
  range("3-5")
  expect(screen.getByRole("alert").textContent).toBe(
    m.rangeError.replace("{total}", "4")
  )
  expect(screen.getByText(m.convert).closest("button")!.disabled).toBe(true)
  range("\u20664,2-3,2\u2069")
  expect(screen.getByText("Preview of page 2")).toBeTruthy()
  const blob = new Blob(["ok"])
  vi.mocked(convert).mockResolvedValue(blob)
  press(m.convert)
  await screen.findByText(m.ready)
  expect(convert).toHaveBeenCalledWith(
    expect.anything(),
    [2, 3, 4],
    200,
    expect.anything(),
    expect.anything()
  )
  const link = await screen.findByRole("link", { name: m.download })
  expect(link.getAttribute("download")).toBe("test.tiff")
  expect(document.activeElement).toBe(link)
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "300" } })
  expect(screen.queryByText(m.ready)).toBeNull()
  range("")
  vi.mocked(convert)
    .mockResolvedValueOnce(null)
    .mockRejectedValueOnce(new Error())
  press(m.convert)
  await screen.findByText(m.limit)
  expect(convert).toHaveBeenLastCalledWith(
    expect.anything(),
    [1, 2, 3, 4],
    300,
    expect.anything(),
    expect.anything()
  )
  press(m.convert)
  await screen.findByText(m.failed)
})
it("blocks long selections, allows cancellation and ignores late results", async () => {
  const pick = setup(101)
  pick()
  await screen.findByText(m.tooMany)
  range("1-101")
  expect(screen.getByText(m.tooMany)).toBeTruthy()
  range("1,".repeat(2500) + "1")
  expect(screen.getByRole("alert").textContent).toBe(
    m.rangeError.replace("{total}", "101")
  )
  range("2")
  let done!: (blob: Blob) => void
  vi.mocked(convert).mockImplementation(
    (_pdf, _pages, _dpi, _signal, progress) => {
      progress(1)
      return new Promise<Blob>((resolve) => {
        done = resolve
      })
    }
  )
  press(m.convert)
  expect(screen.getByText("Converting page 1 of 1…")).toBeTruthy()
  press(m.cancel)
  expect(vi.mocked(convert).mock.calls[0]![3].aborted).toBe(true)
  await act(async () => done(new Blob()))
  expect(screen.queryByText(m.download)).toBeNull()
  press(m.convert)
  pick("")
  expect(vi.mocked(convert).mock.calls[1]![3].aborted).toBe(true)
  expect(screen.getByText(m.openError)).toBeTruthy()
})
it("ignores stale opens and reports unreadable files", async () => {
  const pick = setup()
  let resolve!: (pdf: PDFDocumentProxy) => void
  vi.mocked(openEditablePdf)
    .mockImplementationOnce(
      () =>
        new Promise((r) => {
          resolve = r
        })
    )
    .mockRejectedValueOnce(new Error())
  pick()
  expect(screen.getByText(m.opening)).toBeTruthy()
  pick()
  await screen.findByText(m.openError)
  await act(async () => resolve({ numPages: 3 } as PDFDocumentProxy))
  expect(screen.getByText(m.openError)).toBeTruthy()
})
