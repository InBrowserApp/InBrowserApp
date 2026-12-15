import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"

import { downloadBlob } from "@workspace/ui/lib/download-blob"
import MarkdownToTextConverter from "./client"
import { convert, type Request } from "./core/convert"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class TestWorker {
  static current: TestWorker | undefined
  request!: Request
  onmessage!: (event: MessageEvent<string>) => void
  onerror!: () => void
  terminate = vi.fn()

  postMessage(request: Request) {
    TestWorker.current = this
    this.request = request
  }

  finish() {
    act(() =>
      this.onmessage(
        new MessageEvent("message", { data: convert(this.request) })
      )
    )
  }
}

beforeEach(() => vi.stubGlobal("Worker", TestWorker))
afterEach(() => {
  cleanup()
  TestWorker.current = undefined
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

const button = (name: string) =>
  screen.getByRole<HTMLButtonElement>("button", { name })
const field = (name: string) =>
  screen.getByRole<HTMLTextAreaElement>("textbox", { name })
const edit = (value: string) =>
  fireEvent.change(field(m.input), { target: { value } })

async function nextWorker() {
  await waitFor(() => expect(TestWorker.current).toBeDefined())
  const worker = TestWorker.current!
  TestWorker.current = undefined
  return worker
}

test("copies or downloads the example exactly as shown with optional destinations", async () => {
  const copy = vi
    .spyOn(navigator.clipboard, "writeText")
    .mockResolvedValue(undefined)
  render(<MarkdownToTextConverter messages={m} />)
  expect(button(m.copy).disabled).toBe(true)
  fireEvent.click(button(m.example))
  expect(document.activeElement).toBe(field(m.input))
  const plain =
    "Trip plan\n\nMeet Friday at the museum.\n\n☑ Book tickets\n☐ Pack lunch"
  ;(await nextWorker()).finish()
  expect(field(m.output).value).toBe(plain)
  fireEvent.click(screen.getByRole("checkbox", { name: m.includeUrls }))
  expect(button(m.download).disabled).toBe(true)
  ;(await nextWorker()).finish()
  const withUrls = plain.replace("museum", "museum (https://example.org/map)")
  expect(field(m.output).value).toBe(withUrls)
  expect(field(m.input).value).toBe(m.sample)
  fireEvent.click(button(m.copy))
  await screen.findByText(m.copied)
  expect(copy).toHaveBeenCalledWith(withUrls)
  fireEvent.click(button(m.download))
  const [file, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("plain-text.txt")
  expect(await file.text()).toBe(withUrls)
  fireEvent.click(button(m.clear))
  expect(field(m.input).value).toBe("")
  expect(field(m.output).value).toBe("")
})

test("cancels stale conversions and keeps input on worker failure", async () => {
  render(<MarkdownToTextConverter messages={m} />)
  edit("# old")
  const old = await nextWorker()
  edit("**new**")
  expect(old.terminate).toHaveBeenCalled()
  old.finish()
  expect(field(m.output).value).toBe("")
  expect(screen.getByRole("status").textContent).toBe(m.working)
  const current = await nextWorker()
  act(() => current.onerror())
  expect(field(m.input).value).toBe("**new**")
  expect(screen.getByRole("status").textContent).toBe(m.error)
  edit("---")
  ;(await nextWorker()).finish()
  expect(screen.getByRole("status").textContent).toBe(m.none)
  expect(button(m.copy).disabled).toBe(true)
})

test("imports UTF-8 files and preserves edits on read errors and late reads", async () => {
  const { container } = render(<MarkdownToTextConverter messages={m} />)
  const open = (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
  const note = new File(["# 東京"], "note.md")
  open(note)
  ;(await nextWorker()).finish()
  expect(field(m.output).value).toBe("東京")
  field(m.input).scrollTop = 40
  open(note)
  await waitFor(() => expect(field(m.input).scrollTop).toBe(0))
  expect(field(m.output).value).toBe("東京")
  open(new File([Uint8Array.of(255)], "invalid.md"))
  expect((await screen.findByRole("alert")).textContent).toBe(m.readError)
  expect(field(m.input).value).toBe("# 東京")
  open(note)
  edit("**edit**")
  ;(await nextWorker()).finish()
  expect(screen.queryByRole("alert")).toBeNull()
  expect(field(m.output).value).toBe("edit")
})
