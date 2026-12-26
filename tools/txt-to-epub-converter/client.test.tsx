import {
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { createBook, maxBytes } from "./book"
import Client from "./client"
import m from "./messages/en.json"

vi.mock("./book", async (importOriginal) => ({
  ...(await importOriginal<typeof import("./book")>()),
  createBook: vi.fn(),
}))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.resetAllMocks()
})

function click(name: string) {
  fireEvent.click(screen.getByText(name))
}
function fill(name: string, value: string) {
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
}
it("previews chapters, validates metadata, retries a failed download and clears the draft", async () => {
  const file = new Blob(["book"])
  vi.mocked(createBook)
    .mockRejectedValueOnce(Error())
    .mockResolvedValueOnce(file)
  render(<Client messages={m} lang="en" />)
  click(m.example)
  expect(screen.getAllByRole("listitem")).toHaveLength(2)
  click(m.detect)
  click(m.join)
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
  fill(m.language, "bad!")
  expect(screen.getByRole("alert").textContent).toBe(m.badLanguage)
  fill(m.language, "en")
  fill(m.title, " A/B ")
  fill(m.author, " Z ")
  click(m.download)
  await screen.findByText(m.failed)
  click(m.download)
  await waitFor(() =>
    expect(downloadBlob).toHaveBeenCalledWith(file, "A-B.epub")
  )
  expect(createBook).toHaveBeenCalledWith(
    expect.any(Array),
    { title: "A/B", language: "en", author: "Z" },
    true,
    m.contents,
    expect.any(AbortSignal)
  )
  click(m.clear)
  expect(screen.getByText(m.empty)).toBeTruthy()
  fill(m.source, "New")
  expect(screen.getByText(m.untitled)).toBeTruthy()
})
it("imports UTF-8 and protects an existing draft from invalid or oversized files", async () => {
  const { container } = render(<Client messages={m} lang="en" />)
  function open(file: File) {
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [file] },
    })
  }
  open(new File(["Hello 🌊"], "Journal.TXT"))
  await screen.findByDisplayValue("Journal")
  fill(m.author, "Ada")
  for (const [data, message] of [
    [new Uint8Array([255]), m.readError],
    [new Uint8Array([1]), m.readError],
    ["   ", m.readError],
    ["line\n".repeat(50001), m.limit],
    [new Uint8Array(maxBytes + 1), m.limit],
  ] as const) {
    open(new File([data], "input.txt"))
    await screen.findByText(message)
    expect(screen.getByDisplayValue("Ada")).toBeTruthy()
    expect(screen.getByDisplayValue("Journal")).toBeTruthy()
    expect(screen.getByDisplayValue("Hello 🌊")).toBeTruthy()
    fill(m.source, "edited")
    fill(m.source, "Hello 🌊")
  }
})

it("keeps very long lines editable and can recover from excess chapter matches", () => {
  render(<Client messages={m} lang="en" />)
  const editor = screen.getByLabelText<HTMLTextAreaElement>(m.source)
  fill(m.source, "a".repeat(70000))
  expect(editor.getAttribute("wrap")).toBe("off")
  fill(m.source, "Chapter 1\n".repeat(501))
  expect(editor.getAttribute("wrap")).toBe("soft")
  expect(screen.getByRole("alert").textContent).toBe(m.limit)
  click(m.detect)
  expect(screen.queryByRole("alert")).toBeNull()
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
})
