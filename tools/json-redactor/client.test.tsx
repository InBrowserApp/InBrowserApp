import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import { scan, type Scan } from "./core/redact"
import m from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))
class LocalWorker {
  static latest: LocalWorker
  constructor() {
    LocalWorker.latest = this
  }
  onmessage!: (e: { data: Scan }) => void
  onerror!: () => void
  terminate = vi.fn()
  postMessage = vi.fn<(text: string) => void>()
  reply() {
    const data = scan(this.postMessage.mock.calls[0]![0])
    act(() => this.onmessage({ data }))
  }
}
function setup() {
  vi.stubGlobal("Worker", LocalWorker)
  const { container } = render(<Client messages={m} lang="en" />)
  return (file: File) =>
    fireEvent.change(container.querySelector("input[type=file]")!, {
      target: { files: [file] },
    })
}
afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})
function click(name: string) {
  fireEvent.click(screen.getByRole("button", { name }))
}
function scanText(value: string) {
  fireEvent.change(screen.getByLabelText(m.input), { target: { value } })
  click(m.scan)
  LocalWorker.latest.reply()
}
function search(value: string) {
  fireEvent.change(screen.getByRole("searchbox"), { target: { value } })
}

test("hides the original, searches without changing selections and exports only the redacted text", async () => {
  setup()
  click(m.example)
  LocalWorker.latest.reply()
  expect(screen.queryByLabelText(m.input)).toBeNull()
  const output = screen.getByLabelText<HTMLTextAreaElement>(m.output)
  expect(output.value).toContain("9007199254740993")
  expect(output.value).not.toContain("@example.com")
  screen.getByText("Values replaced: 3")
  search("nothing")
  screen.getByText(m.noMatch)
  search("SHIPPING")
  fireEvent.click(screen.getByRole("checkbox"))
  search("email")
  click(m.suggested)
  expect(output.value).not.toContain("Toronto")
  expect(output.value).not.toContain("@example.com")
  click(m.download)
  const [blob, name] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(name).toBe("redacted.json")
  expect(await blob.text()).toBe(output.value)
  click(m.deselect)
  screen.getByText(m.empty)
  expect(screen.queryByText(m.download)).toBeNull()
  click(m.edit)
  expect(screen.getByLabelText<HTMLTextAreaElement>(m.input).value).toContain(
    "@example.com"
  )
  click(m.clear)
  expect(screen.getByLabelText(m.input)).toHaveProperty("value", "")
})
test("clears pending or completed clipboard confirmations after a selection changes", async () => {
  setup()
  let finish!: () => void
  const writeText = vi
    .fn()
    .mockImplementationOnce(
      () =>
        new Promise<void>((resolve) => {
          finish = resolve
        })
    )
    .mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  scanText('{"email":"private","privateNote":"notes"}')
  click(m.copy)
  expect(writeText).toHaveBeenCalledWith(
    '{"email":"[REDACTED]","privateNote":"notes"}'
  )
  const note = screen.getByRole("checkbox", { name: /privateNote/ })
  fireEvent.click(note)
  await act(async () => finish())
  expect(screen.queryByText(m.copied)).toBeNull()
  click(m.copy)
  await screen.findByText(m.copied)
  expect(writeText).toHaveBeenLastCalledWith(
    '{"email":"[REDACTED]","privateNote":"[REDACTED]"}'
  )
  fireEvent.click(note)
  expect(screen.queryByText(m.copied)).toBeNull()
  click(m.clear)
  expect(screen.getByLabelText(m.input)).toHaveProperty("value", "")
})
test("recovers from invalid input, non-UTF8 import and worker cancellation", async () => {
  const open = setup()
  scanText("not json")
  screen.getByText(m.invalid)
  scanText("[]")
  screen.getByText(m.noFields)
  click(m.open)
  open(new File([new Uint8Array([255])], "bad.json"))
  await screen.findByText(m.fileError)
  expect(screen.getByRole("button", { name: m.scan })).toHaveProperty(
    "disabled",
    true
  )
  open(new File(['{"n":1}'], "good.json"))
  await waitFor(() =>
    expect(screen.getByLabelText(m.input)).toHaveProperty("value", '{"n":1}')
  )
  click(m.scan)
  const worker = LocalWorker.latest
  click(m.cancel)
  expect(worker.terminate).toHaveBeenCalledOnce()
  worker.reply()
  expect(screen.queryByText(m.output)).toBeNull()
  click(m.scan)
  act(() => LocalWorker.latest.onerror())
  screen.getByText(m.failed)
})
test("finds and masks names beyond the first set without a suggested match", () => {
  setup()
  scanText(
    JSON.stringify(
      Object.fromEntries(Array.from({ length: 60 }, (_, i) => ["key" + i, i]))
    )
  )
  screen.getByText(m.empty)
  expect(screen.queryByText(m.suggested)).toBeNull()
  click(m.more)
  fireEvent.click(screen.getByRole("checkbox", { name: /key59/ }))
  const value = screen.getByLabelText<HTMLTextAreaElement>(m.output).value
  expect(JSON.parse(value).key59).toBe("[REDACTED]")
})
