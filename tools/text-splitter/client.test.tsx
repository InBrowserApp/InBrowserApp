import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { createZip } from "@workspace/archive/write-zip"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { splitText } from "./core/split"
import m from "./messages/en.json"

vi.mock("@workspace/archive/write-zip", () => ({ createZip: vi.fn() }))
vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
afterEach(() => {
  cleanup()
  vi.resetAllMocks()
  vi.unstubAllGlobals()
})
test("keeps emoji, combining marks, and CRLF together", () => {
  const clusters = ["👩🏾‍🚀", "é", "🇮🇹", "\r\n", "ก้"]
  expect(splitText(clusters.join(""), "١", "visible", false)).toEqual(
    clusters.map((text) => ({ text, size: 1 }))
  )
  expect(splitText("a bcd👩‍💻", "5", "utf16", true)).toEqual([
    { text: "a bcd", size: 5 },
    { text: "👩‍💻", size: 5 },
  ])
  expect(splitText("📝", "1", "utf16", true)).toBe("tooSmall")
})
test("moves partial words to the next part without trimming whitespace", () => {
  expect(splitText("One  two\n三", "７", "visible", true)).toEqual([
    { text: "One  ", size: 5 },
    { text: "two\n三", size: 5 },
  ])
  expect(splitText("one two", "5", "visible", false)).toEqual([
    { text: "one t", size: 5 },
    { text: "wo", size: 2 },
  ])
  expect(splitText("  \t", "2", "visible", true)).toEqual([
    { text: "  ", size: 2 },
    { text: "\t", size: 1 },
  ])
})
test("keeps words intact when the following space exceeds the limit", () => {
  for (const unit of ["visible", "utf16"] as const) {
    expect(splitText("I saw birds", "5", unit, true)).toEqual([
      { text: "I ", size: 2 },
      { text: "saw ", size: 4 },
      { text: "birds", size: 5 },
    ])
  }
})
test("validates limits without silently truncating text", () => {
  for (const n of ["0", "1.1", "200001", "1e3", ""])
    expect(splitText("a", n, "visible", true)).toBe("invalid")
  expect(splitText("a".repeat(200001), "500", "visible", true)).toBe("tooLong")
  expect(splitText("a".repeat(1001), "1", "visible", true)).toBe("tooMany")
  expect(splitText("a".repeat(1000), "1", "visible", true)).toHaveLength(1000)
})
const click = (name: string) =>
  fireEvent.click(screen.getByRole("button", { name }))
const fill = (name: string, value: string) =>
  fireEvent.change(screen.getByLabelText(name), { target: { value } })
function setup() {
  render(<Client lang="en" messages={m} />)
  fill(m.source, "one two")
  fill(m.limit, "5")
}
test("navigates and copies just the active part, then resets on edits", async () => {
  const writeText = vi.fn()
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  setup()
  click(m.next)
  click(m.copy)
  await waitFor(() => expect(writeText).toHaveBeenCalledWith("two"))
  click(m.previous)
  fireEvent.click(screen.getByRole("checkbox"))
  screen.getByDisplayValue("one t")
  fill(m.unit, "utf16")
  fill(m.limit, "0")
  screen.getByRole("textbox", { name: m.limit, description: m.invalid })
  click(m.clear)
  click(m.example)
  expect(document.activeElement).toBe(screen.getByLabelText(m.source))
  screen.getByDisplayValue("32")
})
test("exports numbered files and allows a retry if the archive fails", async () => {
  setup()
  const zip = vi.mocked(createZip)
  zip.mockRejectedValueOnce(new Error()).mockResolvedValueOnce(new Blob())
  click(m.download)
  await screen.findByRole("alert")
  click(m.download)
  await waitFor(() => expect(downloadBlob).toHaveBeenCalledOnce())
  expect(zip.mock.calls[1]![0].map((f) => f.path)).toEqual([
    "part-0001.txt",
    "part-0002.txt",
  ])
})
test("does not download a stale ZIP after editing", async () => {
  setup()
  let finish!: (blob: Blob) => void
  vi.mocked(createZip).mockImplementation(
    () =>
      new Promise((r) => {
        finish = r
      })
  )
  click(m.download)
  click(m.clear)
  expect(vi.mocked(createZip).mock.calls[0]![2].aborted).toBe(true)
  await act(async () => finish(new Blob()))
  expect(downloadBlob).not.toHaveBeenCalled()
})
