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
const note = {
  author: "A",
  date: "",
  kind: "ins" as const,
  text: "Hi",
  part: "word/document.xml",
  paragraph: 3,
}
it("exports all matching rows with protected cells and searches revision text", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  open.mockResolvedValueOnce([
    ...Array(50).fill(note),
    { ...note, kind: "del", author: "@Ada", text: "=30 days" },
  ])
  const choose = setup()
  choose()
  await screen.findByText(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("30 days"))
  )
  click(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(51)
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "DAYS" } })
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("review-changes.csv")
  expect(readCsvRows(await blob.text())[1]).toEqual([
    m.del,
    "'=30 days",
    "'@Ada",
    "",
    note.part,
    "3",
  ])
  fireEvent.change(search, { target: { value: "none" } })
  screen.getByText(m.none)
  click(m.clear)
  expect(screen.queryByRole("searchbox")).toBeNull()
})
it("clears the previous list on errors and empty documents", async () => {
  const choose = setup()
  open
    .mockResolvedValueOnce([])
    .mockRejectedValueOnce(Error())
    .mockResolvedValueOnce("limit")
  choose()
  await screen.findByText(m.empty)
  choose()
  await screen.findByText(m.failed)
  choose()
  await screen.findByText(m.limit)
})
it("discards pending reads on cancellation or replacement", async () => {
  const choose = setup()
  let finish!: (result: Result) => void
  open.mockReturnValueOnce(
    new Promise((r) => {
      finish = r
    })
  )
  choose()
  await waitFor(() => expect(open).toHaveBeenCalled())
  click(m.cancel)
  expect(open.mock.calls[0]![1].aborted).toBe(true)
  await act(async () => finish([note]))
  expect(screen.queryByText(note.text)).toBeNull()
  open.mockResolvedValueOnce([{ ...note, date: "2025" }])
  choose()
  await screen.findByText("2025")
})
