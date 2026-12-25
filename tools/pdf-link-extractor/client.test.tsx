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
const link = { subtype: "Link", url: "https://example.org/study" }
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
it("groups repeated destinations by physical page, preserving queries and fragments", async () => {
  const extra = link.url + "?q=1#result"
  pages(
    [
      link,
      link,
      { ...link, url: extra },
      { subtype: "Link", unsafeUrl: link.url },
      { subtype: "Text", url: link.url },
      { ...link, url: "mailto:a@example.org" },
      { subtype: "Link", dest: "internal" },
    ],
    2
  )
  expect(await read()).toEqual([
    { url: link.url, pages: [1, 2] },
    { url: extra, pages: [1, 2] },
  ])
  expect(destroy).toHaveBeenCalledOnce()
})
it("rejects excessive document sizes, pages and link data without partial exports", async () => {
  expect(
    await extract(
      { size: 64 * 1024 * 1024 + 1 } as File,
      new AbortController().signal
    )
  ).toBe("limit")
  pages([], 2001)
  expect(await read()).toBe("limit")
  pages(Array(10001).fill(link))
  expect(await read()).toBe("limit")
  pages([{ ...link, url: link.url + "x".repeat(2000000) }])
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
it("copies all matches including undisplayed rows and exports filtered URLs with their pages", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const choose = setup("tr")
  const urls = Array.from({ length: 51 }, (_, i) => link.url + "/ITEM/" + i)
  pages(
    urls.map((url) => ({ ...link, url })),
    2
  )
  choose()
  await screen.findByText(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(50)
  expect(screen.queryByRole("link")).toBeNull()
  click(m.copy)
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(urls.join("\n")))
  click(m.more)
  expect(screen.getAllByRole("listitem")).toHaveLength(51)
  const search = screen.getByRole("searchbox")
  fireEvent.change(search, { target: { value: "item/50" } })
  click(m.copyOne + " " + urls[50])
  expect(writeText).toHaveBeenCalledWith(urls[50])
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("review-links.csv")
  expect(readCsvRows(await blob.text())).toEqual([
    ["URL", m.pages],
    [urls[50], "1, 2"],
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
it("keeps semicolons in the quoted URL field on spreadsheet import", async () => {
  const choose = setup()
  const url = "https://example.org/doc;=1+1;test"
  pages([{ ...link, url }])
  choose()
  await screen.findByText(url)
  click(m.download)
  const [blob] = vi.mocked(downloadBlob).mock.calls[0]!
  const text = await blob.text()
  expect(text).toContain(`"${url}","1"`)
  expect(readCsvRows(text)[1]).toEqual([url, "1"])
})
