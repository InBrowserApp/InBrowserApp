import { act, cleanup, render, screen, fireEvent } from "@testing-library/react"
import { afterEach, vi, expect, it } from "vitest"
import type { PDFDocumentProxy } from "pdfjs-dist"
import { openEditablePdf } from "@workspace/pdf-reader/editing"
import { convert } from "./convert"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("./convert", () => ({ convert: vi.fn() }))
vi.mock("@workspace/pdf-reader/editing", () => ({ openEditablePdf: vi.fn() }))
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
const image = { file: new Blob(["png"]), width: 1080, height: 2880 }
it("renders all pages then updates range, width and format without stale downloads", async () => {
  vi.mocked(convert).mockResolvedValue(image)
  setup()()
  const link = await screen.findByRole("link", { name: "Download PNG" })
  expect(link.getAttribute("download")).toBe("test-long.png")
  expect(convert).toHaveBeenCalledWith(
    expect.anything(),
    [1, 2, 3, 4],
    1080,
    "PNG",
    expect.anything(),
    expect.anything()
  )
  range("3–5")
  expect(screen.getByRole("alert").textContent).toBe(
    m.rangeError.replace("{total}", "4")
  )
  expect(screen.queryByRole("link")).toBeNull()
  range("4,2-3,2")
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "1920" } })
  press("JPG")
  const jpg = await screen.findByRole("link", { name: "Download JPG" })
  expect(jpg.getAttribute("download")).toBe("test-long.jpg")
  expect(screen.getByText(m.reduced)).toBeTruthy()
  expect(convert).toHaveBeenLastCalledWith(
    expect.anything(),
    [2, 3, 4],
    1920,
    "JPG",
    expect.anything(),
    expect.anything()
  )
})
it("bounds selections and handles limits and conversion errors", async () => {
  const pick = setup(101)
  pick()
  await screen.findByText(m.tooMany)
  range("1-33")
  expect(screen.getByText(m.tooMany)).toBeTruthy()
  range("1,".repeat(2500) + "1")
  expect(screen.getByRole("alert").textContent).toBe(
    m.rangeError.replace("{total}", "101")
  )
  vi.mocked(convert)
    .mockResolvedValueOnce(null)
    .mockRejectedValueOnce(new Error())
    .mockResolvedValue(image)
  range("1")
  await screen.findByText(m.limit)
  range("2")
  await screen.findByText(m.failed)
  press(m.retry)
  await screen.findByRole("link")
  pick("")
  expect(screen.getByText(m.openError)).toBeTruthy()
})
it("cancels a pending conversion and ignores late replies", async () => {
  const pick = setup()
  let done!: (value: typeof image) => void
  vi.mocked(convert)
    .mockImplementationOnce((_pdf, _nums, _w, _fmt, _signal, progress) => {
      progress(2)
      return new Promise((resolve) => {
        done = resolve
      })
    })
    .mockResolvedValue(image)
  pick()
  await screen.findByText("Rendering page 2 of 4…")
  press(m.cancel)
  expect(vi.mocked(convert).mock.calls[0]![4].aborted).toBe(true)
  await act(async () => done(image))
  expect(screen.queryByRole("link")).toBeNull()
  press(m.retry)
  await screen.findByRole("link")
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

it("does not report a cancelled renderer as an error", async () => {
  vi.mocked(convert).mockImplementationOnce(
    (_pdf, _nums, _width, _format, signal, progress) => {
      progress(2)
      return new Promise((_resolve, reject) => {
        signal.addEventListener("abort", () => reject(signal.reason))
      })
    }
  )
  setup()()
  await screen.findByText("Rendering page 2 of 4…")
  await act(async () => press(m.cancel))
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getByText(m.retry)).toBeTruthy()
})

it("keeps page totals visible and safe to paste into comma-separated ranges", async () => {
  vi.mocked(convert).mockResolvedValue(image)
  setup(1234)()
  await screen.findByText("All pages · 1234")
  expect(screen.getByText(m.tooMany)).toBeTruthy()
  range("1235")
  expect(
    screen.getByText("Enter page numbers or ranges from 1 to 1234.")
  ).toBeTruthy()
  range("1234")
  expect(screen.getByText("Selected pages: 1 of 1234")).toBeTruthy()
  await screen.findByRole("link")
  expect(vi.mocked(convert).mock.calls[0]![1]).toEqual([1234])
})
