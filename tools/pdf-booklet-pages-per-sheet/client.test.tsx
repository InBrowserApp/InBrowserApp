import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import BookletPdf from "./client"
import messages from "./messages/en.json"

const { openDocument, previewPages, makePrintPdf, downloadBlob } = vi.hoisted(
  () => ({
    openDocument: vi.fn(),
    previewPages: vi.fn(),
    makePrintPdf: vi.fn(),
    downloadBlob: vi.fn(),
  })
)
vi.mock("./pdf", () => ({ openDocument, previewPages, makePrintPdf }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob }))

afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

test("previews both sides and exports the same booklet arrangement", async () => {
  openDocument.mockResolvedValue({ numPages: 8 })
  previewPages.mockImplementation(async (_, pages: number[]) =>
    pages.map(() => ({
      view: { width: 200, height: 300 },
      canvas: document.createElement("canvas"),
    }))
  )
  const result = new Blob(["print PDF"])
  makePrintPdf.mockResolvedValue(result)
  const { container } = render(<BookletPdf lang="en" messages={messages} />)
  fireEvent.change(container.querySelector('input[type="file"]')!, {
    target: { files: [new File(["pdf"], "guide.pdf")] },
  })
  const front = await screen.findByRole("group", {
    name: "Sheet 1 of 2 · Front",
  })
  expect(
    within(front)
      .getAllByRole("img")
      .map((el) => el.getAttribute("aria-label"))
  ).toEqual(["Page 8", "Page 1"])
  fireEvent.click(screen.getByRole("button", { name: messages.back }))
  const back = await screen.findByRole("group", { name: "Sheet 1 of 2 · Back" })
  expect(
    within(back)
      .getAllByRole("img")
      .map((el) => el.getAttribute("aria-label"))
  ).toEqual(["Page 2", "Page 7"])
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  await screen.findByText(messages.done)
  expect(makePrintPdf).toHaveBeenCalledExactlyOnceWith(
    expect.any(File),
    expect.objectContaining({ numPages: 8 }),
    expect.objectContaining({
      sheets: [
        { front: [8, 1], back: [2, 7] },
        { front: [6, 3], back: [4, 5] },
      ],
    }),
    expect.any(AbortSignal)
  )
  expect(downloadBlob).toHaveBeenCalledExactlyOnceWith(
    result,
    "guide-booklet.pdf"
  )
})
