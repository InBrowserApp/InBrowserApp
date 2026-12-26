import { readCsvRows } from "@workspace/record-csv"
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { extract, type Result } from "./extract"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("./extract", () => ({ extract: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const open = vi.mocked(extract)
afterEach(() => {
  cleanup()
  vi.clearAllMocks()
  vi.unstubAllGlobals()
})
function setup() {
  const { container } = render(<Client lang="en" messages={m} />)
  return () =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [new File([""], "review.docx")] },
    })
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const row = {
  part: "word/document.xml",
  paragraph: 1,
  label: "Guide",
  target: "https://example.org/guide",
}
it("searches beyond the preview and exports spreadsheet-safe text while copying the exact address", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const target = "https://example.org/;=x"
  open.mockResolvedValueOnce([
    ...Array(50).fill(row),
    { ...row, label: "=1+2", target },
  ])
  setup()()
  await screen.findByText(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  click(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(51)
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "1+2" } })
  click(m.copyAll)
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(target))
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("review-links.csv")
  expect(readCsvRows(await blob.text())[1]).toEqual([
    row.part,
    "1",
    "https://example.org/;'=x",
    "'=1+2",
  ])
})
it("ignores stale results after replacing a document", async () => {
  let finish!: (result: Result) => void
  open
    .mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          finish = resolve
        })
    )
    .mockResolvedValueOnce([])
  const choose = setup()
  choose()
  await waitFor(() => expect(open).toHaveBeenCalled())
  open.mockClear()
  choose()
  await screen.findByText(m.empty)
  await act(async () => finish([row]))
  screen.getByText(m.empty)
})
