import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import messages from "./messages/en.json"
import type { Reply } from "./worker"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

let workers: TestWorker[]

class TestWorker {
  onmessage?: (event: MessageEvent<Reply>) => void
  onerror?: () => void
  postMessage = vi.fn()
  terminate = vi.fn()

  constructor() {
    workers.push(this)
  }

  reply(data: Reply) {
    act(() => this.onmessage?.(new MessageEvent("message", { data })))
  }
}

function renderTool() {
  return render(<Client lang="en" messages={messages} />)
}

function trySample() {
  fireEvent.click(screen.getByRole("button", { name: messages.sample }))
  return workers.at(-1)!
}

beforeEach(() => {
  workers = []
  vi.stubGlobal("Worker", TestWorker)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

test("converts the sample and downloads the resulting CSV", () => {
  renderTool()
  const worker = trySample()
  expect(worker.postMessage).toHaveBeenCalledWith(expect.any(File))
  expect(screen.getByRole("status").textContent).toBe(messages.indexing)
  const csv = new Blob()
  worker.reply({
    kind: "ready",
    count: 12,
    headersTruncated: true,
    csv,
    preview: [["", "", "", "Hello", ""]],
  })
  expect(screen.getByRole("status").textContent).toContain(
    "Recognized messages (12)"
  )
  expect(screen.getByRole("alert").textContent).toBe(messages.headerLimit)
  expect(screen.getByText(messages.limited)).toBeTruthy()
  expect(screen.getByText("Hello")).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(downloadBlob).toHaveBeenCalledWith(csv, "museum.csv")
  fireEvent.click(screen.getByRole("button", { name: messages.clear }))
  expect(screen.queryByText("Hello")).toBeNull()
  expect(document.activeElement).toBe(
    screen.getByRole("button", { name: messages.chooseFile })
  )
})

test("can retry with an extensionless mailbox and cancel conversion", () => {
  const { container } = renderTool()
  const first = trySample()
  first.reply({ kind: "invalid" })
  expect(screen.getByRole("alert").textContent).toBe(messages.invalid)

  const file = new File(["data"], "Inbox")
  fireEvent.change(container.querySelector("input")!, {
    target: { files: [file] },
  })
  expect(workers[1]!.postMessage).toHaveBeenCalledWith(file)
  act(() => workers[1]!.onerror?.())
  expect(screen.getByRole("alert").textContent).toBe(messages.failed)

  fireEvent.change(container.querySelector("input")!, {
    target: { files: [new File(["data"], "Inbox")] },
  })
  const last = workers.at(-1)!
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(last.terminate).toHaveBeenCalled()
  last.reply({
    kind: "ready",
    count: 1,
    headersTruncated: false,
    preview: [],
    csv: new Blob(),
  })
  expect(screen.queryByRole("button", { name: messages.download })).toBeNull()
})

test("names the download when the source is just .mbox", () => {
  const { container } = renderTool()
  fireEvent.change(container.querySelector("input")!, {
    target: { files: [new File(["data"], ".mbox")] },
  })
  const csv = new Blob()
  workers[0]!.reply({
    kind: "ready",
    count: 1,
    headersTruncated: false,
    preview: [["", "", "", "Hello", ""]],
    csv,
  })
  expect(screen.queryByText(messages.limited)).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  expect(downloadBlob).toHaveBeenCalledWith(csv, "mailbox.csv")
})
