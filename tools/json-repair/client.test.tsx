import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { afterEach, expect, test, vi } from "vitest"
import Client from "./client"
import { repair, type Result } from "./core/repair"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class TestWorker {
  static latest: TestWorker
  constructor() {
    TestWorker.latest = this
  }
  onmessage!: (event: { data: Result }) => void
  onerror!: () => void
  postMessage = vi.fn<(text: string) => void>()
  terminate = vi.fn()
  respond(data = repair(this.postMessage.mock.calls[0]![0])) {
    act(() => this.onmessage({ data }))
  }
}
function setup() {
  vi.stubGlobal("Worker", TestWorker)
  const { container } = render(<Client lang="en" messages={m} />)
  const editor = screen.getByRole<HTMLTextAreaElement>("textbox")
  return {
    editor,
    container,
    paste: (value: string) => fireEvent.change(editor, { target: { value } }),
    open: (file: File) =>
      fireEvent.change(container.querySelector("input[type=file]")!, {
        target: { files: [file] },
      }),
  }
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
test("exports the clean repair even when showing changes and resets on edits", async () => {
  const writeText = vi.fn().mockRejectedValue(new Error("denied"))
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { editor, container, paste } = setup()
  click(m.example)
  TestWorker.latest.respond()
  screen.getByText(m.repaired)
  const expected = container.querySelector("pre")!.textContent
  expect(expected).toContain("9007199254740993")
  expect(expected).not.toBe(editor.value)
  fireEvent.click(screen.getByRole("checkbox"))
  expect(container.querySelector("del")).toBeTruthy()
  expect(container.querySelector("ins")).toBeTruthy()
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("repaired.json")
  expect(await blob.text()).toBe(expected)
  click(m.copy)
  await screen.findByText(m.copyFailed)
  expect(writeText).toHaveBeenCalledWith(expected)
  expect(container.querySelector("pre")!.textContent).toBe(expected)
  paste("hello")
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.repair)
  TestWorker.latest.respond()
  screen.getByText(m.string)
  click(m.clear)
  expect(editor.value).toBe("")
})
test("shows invalid UTF-8 without destroying the original and selects a syntax problem after retry", async () => {
  const { open, editor, paste } = setup()
  paste("original")
  click(m.open)
  open(new File([new Uint8Array([0xff])], "bad.json"))
  await screen.findByText(m.fileError)
  expect(editor.value).toBe("original")
  expect(screen.getByRole("button", { name: m.repair })).toHaveProperty(
    "disabled",
    true
  )
  open(new File(["{a:1,\r\n:2}"], "data.json"))
  await waitFor(() =>
    expect(editor.value.replace(/\r\n/g, "\n")).toBe("{a:1,\n:2}")
  )
  click(m.repair)
  TestWorker.latest.respond()
  expect(screen.getByRole("alert").textContent).toBe(
    m.location.replace("{line}", "2").replace("{column}", "1")
  )
  expect(editor.selectionStart).toBe(6)
  paste("[]")
  click(m.repair)
  TestWorker.latest.respond()
  screen.getByText(m.valid)
  expect(screen.queryByRole("checkbox")).toBeNull()
})
test("cancels obsolete work, retries after worker errors and handles unavailable previews", () => {
  const { paste } = setup()
  paste("true")
  click(m.repair)
  const first = TestWorker.latest
  click(m.cancel)
  expect(first.terminate).toHaveBeenCalledOnce()
  first.respond()
  expect(screen.queryByText(m.valid)).toBeNull()
  click(m.repair)
  act(() => TestWorker.latest.onerror())
  screen.getByText(m.failed)
  paste("[1,]")
  click(m.repair)
  TestWorker.latest.respond({ kind: "repaired", text: "[1]", string: false })
  screen.getByText(m.noDiff)
})
