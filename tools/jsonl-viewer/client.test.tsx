import {
  act,
  cleanup,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react"
import { afterEach, expect, it, vi } from "vitest"

import JsonlViewer from "./client"
import { parseJsonLines, type ParsedJsonLines } from "./core/json-lines"
import m from "./messages/en.json"

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function setup() {
  const { container } = render(<JsonlViewer messages={m} lang="en" />)
  return {
    button: (name: string) => screen.getByRole("button", { name }),
    paste: (value: string) =>
      fireEvent.change(screen.getByLabelText(m.paste), { target: { value } }),
    search: (value: string) =>
      fireEvent.change(screen.getByLabelText(m.search), { target: { value } }),
    summary: (number: number) =>
      [...container.querySelectorAll("summary")].find((summary) =>
        summary.textContent?.startsWith(`Line ${number}`)
      ),
    upload: (file?: File) =>
      fireEvent.change(container.querySelector('input[type="file"]')!, {
        target: { files: file ? [file] : [] },
      }),
  }
}

function expand(summary: HTMLElement) {
  const details = summary.closest("details")!
  details.open = true
  fireEvent(details, new Event("toggle"))
  return details
}

it("shows the example, filters malformed lines and lets the user fix them without resetting the filter", () => {
  const { button, paste, search, summary } = setup()
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button(m.example))
  expect(summary(1)).toBeTruthy()
  expect(summary(3)?.textContent).toContain(m.invalid)

  fireEvent.click(button(m.errorsOnly))
  expect(button(m.errorsOnly).getAttribute("aria-pressed")).toBe("true")
  expect(summary(1)).toBeUndefined()
  expect(expand(summary(3)!).querySelector("p")?.textContent).toBeTruthy()

  search("missing")
  expect(screen.getByText(m.noMatches)).toBeTruthy()
  fireEvent.click(button(m.clearSearch))
  expect(document.activeElement).toBe(screen.getByLabelText(m.search))

  paste('{"fixed":true}')
  expect(screen.getByText(m.noErrors)).toBeTruthy()
  fireEvent.click(button(m.clear))
  expect(screen.getByText(m.empty)).toBeTruthy()
  fireEvent.click(button(m.example))
  expect(button(m.errorsOnly).getAttribute("aria-pressed")).toBe("false")
})

it("expands valid and blank lines and copies the original JSON spelling", async () => {
  const writeText = vi.fn().mockResolvedValue(undefined)
  vi.stubGlobal("navigator", { clipboard: { writeText } })
  const { button, paste, summary } = setup()
  const raw = '{"id":9007199254740993}'
  paste(`${raw}\n\n ${JSON.stringify("a".repeat(400))}`)

  expect(summary(3)?.textContent).toContain("…")
  expect(expand(summary(2)!).textContent).toContain(m.emptyLine)
  expect(expand(summary(2)!).querySelector("pre")).toBeNull()
  expect(expand(summary(1)!).querySelector("pre")?.textContent).toContain(
    '"id": 9007199254740993'
  )
  fireEvent.click(button(m.copy))
  await waitFor(() => expect(writeText).toHaveBeenCalledWith(raw))
})

it("paginates source lines and resets the page when searching", () => {
  const { button, paste, search, summary } = setup()
  paste(
    Array.from({ length: 28 }, (_, index) => `{"id":${index + 1}}`).join("\n")
  )
  expect(screen.getByText("1–25 of 28")).toBeTruthy()
  expect((button(m.previous) as HTMLButtonElement).disabled).toBe(true)
  fireEvent.click(button(m.next))
  expect(screen.getByText("26–28 of 28")).toBeTruthy()
  expect(summary(28)).toBeTruthy()
  fireEvent.click(button(m.previous))
  expect(summary(1)).toBeTruthy()
  fireEvent.click(button(m.next))
  search('"id":2}')
  expect(summary(2)).toBeTruthy()
  expect(summary(28)).toBeUndefined()
})

class FileWorker {
  static latest: FileWorker
  onmessage!: (event: MessageEvent<ParsedJsonLines | null>) => void
  onerror!: () => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    FileWorker.latest = this
  }

  complete(records: ParsedJsonLines | null) {
    act(() => this.onmessage(new MessageEvent("message", { data: records })))
  }
}

it("opens and drops files and preserves pasted input after a failed replacement", () => {
  vi.stubGlobal("Worker", FileWorker)
  const { button, paste, summary, upload } = setup()
  fireEvent.click(button(m.openFile))
  paste('{"before":true}')
  upload()
  upload(new File([], "invalid.ndjson"))
  expect(screen.getByText(m.reading)).toBeTruthy()
  FileWorker.latest.complete(null)
  expect(screen.getByRole("alert").textContent).toBe(m.readError)
  expect(summary(1)?.textContent).toContain("before")

  const source = screen.getByRole("region", { name: m.source })
  const raw = '\uFEFF{"id":1}\r\nnull'
  const file = new File([raw], "export.ndjson")
  const transfer = { types: ["Files"], files: [file] }
  fireEvent.dragOver(source, { dataTransfer: { types: ["text/plain"] } })
  expect(screen.queryByText(m.releaseFile)).toBeNull()
  fireEvent.dragOver(source, { dataTransfer: transfer })
  expect(screen.getByText(m.releaseFile)).toBeTruthy()
  fireEvent.dragLeave(source)
  expect(screen.queryByText(m.releaseFile)).toBeNull()
  fireEvent.dragOver(source, { dataTransfer: transfer })
  fireEvent.drop(source, { dataTransfer: transfer })
  expect(FileWorker.latest.postMessage).toHaveBeenCalledWith(file)
  FileWorker.latest.complete(parseJsonLines(raw))
  expect(screen.getByText(file.name)).toBeTruthy()
  expect(expand(summary(1)!).querySelector("p")?.textContent).toBe(m.bom)
  expect(summary(2)?.textContent).toContain("null")

  upload(new File([], "empty.jsonl"))
  FileWorker.latest.complete(parseJsonLines(""))
  expect(screen.getByText(m.emptyFile)).toBeTruthy()
})

it("keeps the current source and resets search only after a replacement is ready", () => {
  vi.stubGlobal("Worker", FileWorker)
  const { paste, search, summary, upload } = setup()
  upload(new File([], "old.jsonl"))
  FileWorker.latest.complete(parseJsonLines('{"old":true}'))
  search("old")
  upload(new File([], "new.jsonl"))
  expect(summary(1)?.textContent).toContain("old")
  expect(screen.getByText("old.jsonl")).toBeTruthy()
  expect(screen.queryByText("new.jsonl")).toBeNull()
  FileWorker.latest.complete(parseJsonLines('{"new":true}'))
  expect(summary(1)?.textContent).toContain("new")
  expect(screen.getByText("new.jsonl")).toBeTruthy()

  upload(new File([], "pending.jsonl"))
  act(() => FileWorker.latest.onerror())
  expect(screen.getByRole("alert").textContent).toBe(m.readError)
  expect(summary(1)?.textContent).toContain("new")

  fireEvent.click(screen.getByRole("button", { name: m.clear }))
  upload(new File([], "slow.jsonl"))
  const reader = FileWorker.latest
  paste('{"latest":true}')
  expect(reader.terminate).toHaveBeenCalledOnce()
  reader.complete(parseJsonLines('{"tooLate":true}'))
  expect(screen.queryByText("slow.jsonl")).toBeNull()
  expect(summary(1)?.textContent).toContain("latest")
})
