import { readCsvRows } from "@workspace/record-csv"
import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { openPdfDocument } from "@workspace/pdf-reader/document"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { extract } from "./extract"
import Client from "./client"
import m from "./messages/en.json"
vi.mock("@workspace/pdf-reader/document", () => ({ openPdfDocument: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
const open = vi.mocked(openPdfDocument)
const note = {
  subtype: "Text",
  titleObj: { str: "A" },
  contentsObj: { str: "Draft" },
}
const destroy = vi.fn(async () => {})
function task(promise: Promise<unknown>) {
  open.mockReturnValueOnce({ promise, destroy } as unknown as ReturnType<
    typeof openPdfDocument
  >)
}
function pages(annotations: object[], numPages = 1) {
  task(
    Promise.resolve({
      numPages,
      getPage: async () => ({
        getAnnotations: async () => annotations,
        cleanup: vi.fn(),
      }),
    })
  )
}
const file = {
  name: "review.pdf",
  size: 42,
  arrayBuffer: async () => new ArrayBuffer(1),
} as File
const read = () => extract(file, new AbortController().signal)
beforeEach(() => {
  vi.clearAllMocks()
})
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})
it("collects written marks and replies without duplicating groups or popups", async () => {
  pages([
    note,
    { ...note, replyType: "Group" },
    { ...note, subtype: "Link" },
    { ...note, subtype: "Popup" },
    { subtype: "Highlight" },
    { subtype: "Ink", contentsObj: { str: "  " } },
    { subtype: "Text", inReplyTo: "1R", contentsObj: { str: "OK" } },
  ])
  expect(await read()).toEqual([
    { type: "Text", page: 1, author: "A", comment: "Draft", reply: false },
    { type: "Text", page: 1, author: "", comment: "OK", reply: true },
  ])
  expect(destroy).toHaveBeenCalledOnce()
})
it("rejects excessive document sizes, pages and comment data without partial exports", async () => {
  expect(
    await extract(
      { size: 64 * 1024 * 1024 + 1 } as File,
      new AbortController().signal
    )
  ).toBe("limit")
  pages([], 2001)
  expect(await read()).toBe("limit")
  pages(Array(10001).fill(note))
  expect(await read()).toBe("limit")
  pages([{ ...note, contentsObj: { str: "x".repeat(2000001) } }])
  expect(await read()).toBe("limit")
})
function setup(lang = "en") {
  const { container } = render(<Client messages={m} lang={lang} />)
  return (f = file) =>
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [f] },
    })
}
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
it("filters by author and exports all matches including unloaded rows", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const choose = setup()
  pages([
    ...Array(50).fill(note),
    { ...note, titleObj: { str: "@Ada" }, contentsObj: { str: "=1+2" } },
  ])
  choose()
  await screen.findByText(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  click(m.copy)
  await waitFor(() =>
    expect(writeText).toHaveBeenCalledWith(expect.stringContaining("=1+2"))
  )
  click(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(51)
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "ada" } })
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("review-comments.csv")
  expect(readCsvRows(await blob.text())[1]).toEqual([
    "1",
    "'@Ada",
    "Text",
    "'=1+2",
  ])
  fireEvent.change(search, { target: { value: "none" } })
  screen.getByText(m.none)
})
it("distinguishes empty, locked, unreadable and broken files", async () => {
  const choose = setup()
  pages([])
  choose()
  await screen.findByText(m.empty)
  for (const [name, label] of [
    ["PasswordException", m.locked],
    ["Error", m.failed],
  ] as const) {
    const error = new Error()
    error.name = name
    task(
      Promise.resolve().then(() => {
        throw error
      })
    )
    choose()
    await screen.findByText(label)
  }
  choose({
    ...file,
    arrayBuffer: async () => {
      throw Error()
    },
  } as File)
  await screen.findByText(m.failed)
})
it("terminates the pending document on cancel", async () => {
  const choose = setup()
  let finish!: (value: unknown) => void
  task(
    new Promise((r) => {
      finish = r
    })
  )
  choose()
  await waitFor(() => expect(open).toHaveBeenCalled())
  click(m.cancel)
  expect(destroy).toHaveBeenCalledOnce()
  await act(async () => finish({ numPages: 1 }))
  expect(screen.queryByRole("alert")).toBeNull()
})

it("uses rich text only for blank plain comments without repeating popups", async () => {
  const richText = { str: "Please fix." }
  pages([
    { ...note, richText },
    { subtype: "Text", contentsObj: { str: " " }, richText },
    { subtype: "Popup", richText },
  ])
  expect(await read()).toMatchObject([
    { comment: "Draft" },
    { comment: "Please fix." },
  ])
})
it("matches PDF type names independently of Turkish casing", async () => {
  const choose = setup("tr")
  pages([{ ...note, subtype: "Ink" }, note])
  choose()
  const search = await screen.findByRole("searchbox")
  fireEvent.change(search, { target: { value: "ink" } })
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
  screen.getByText("Ink")
})
