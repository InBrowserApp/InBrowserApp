// @vitest-environment jsdom
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import m from "./messages/en.json"
import type { Reply } from "./types"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  onmessage!: (event: { data: Reply }) => void
  onerror!: () => void
  onmessageerror!: () => void
  postMessage = vi.fn()
  terminate = vi.fn()
  respond(data: Reply) {
    act(() => this.onmessage({ data }))
  }
}
function setup(filename = "test.xlsx", lang = "en") {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang={lang} messages={m} />)
  return () =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [new File([""], filename)] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function readCsv(blob: Blob) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(String(reader.result))
    reader.onerror = () => reject(reader.error)
    reader.readAsText(blob)
  })
}
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("filters feedback by author and exports only the matching messages with guarded CSV values", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  setup("budget.xlsm")()
  TestWorker.latest.respond([
    {
      sheet: "Prices",
      address: "B7",
      kind: "comment",
      author: "Ada",
      text: "@team",
    },
    { sheet: "Prices", address: "B7", kind: "reply", author: "Jo", text: "OK" },
    { sheet: "Other", address: "B3", kind: "note", author: "", text: "Second" },
  ])
  screen.getByText(m.note)
  fireEvent.change(screen.getByRole("searchbox"), { target: { value: "ada" } })
  expect(screen.getAllByRole("listitem")).toHaveLength(1)
  click(m.copyAll)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenCalledWith("@team")
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("budget-comments.csv")
  expect((await readCsv(blob)).split("\r\n")).toEqual([
    '"Worksheet","Cell","Type","Author","Text"',
    '"Prices","B7","Comment","Ada","\x27@team"',
  ])
})

test("matches Turkish names without changing ASCII column addresses", () => {
  setup("notes.xlsx", "tr")()
  TestWorker.latest.respond([
    { sheet: "A", address: "I7", author: "İpek", kind: "note", text: "A" },
    { sheet: "A", address: "B2", author: "Işık", kind: "comment", text: "B" },
  ])
  for (const [value, name] of [
    ["ipek", "İpek"],
    ["ışık", "Işık"],
    ["i7", "İpek"],
  ] as const) {
    fireEvent.change(screen.getByRole("searchbox"), { target: { value } })
    expect(screen.getAllByRole("listitem")).toHaveLength(1)
    screen.getByText(name)
  }
})
