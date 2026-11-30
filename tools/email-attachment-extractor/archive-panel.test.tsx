import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, expect, test, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import { ArchivePanel } from "./archive-panel"
import type { ArchiveReply } from "./archive-worker"
import messages from "./messages/en.json"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
})

function openArchive() {
  const file = new File(["mailbox"], "Mail.mbox")
  const cancel = vi.fn()
  const worker = {
    postMessage: vi.fn(),
    terminate: vi.fn(),
    onmessage: (_event: { data: ArchiveReply }) => {},
    onerror: () => {},
  }
  vi.stubGlobal(
    "Worker",
    class {
      constructor() {
        return worker
      }
    }
  )
  render(
    <ArchivePanel file={file} messages={messages} lang="en" cancel={cancel} />
  )
  expect(worker.postMessage).toHaveBeenCalledWith(file)
  const reply = (data: ArchiveReply) => act(() => worker.onmessage({ data }))
  return { worker, reply, cancel }
}

test("shows archive progress and reports the exported and skipped counts", () => {
  const { worker, reply, cancel } = openArchive()
  expect(screen.getByRole("status").textContent).toBe(messages.archiveReading)
  reply({ kind: "progress", done: 2, total: 4 })
  expect(screen.getByRole("progressbar").getAttribute("aria-valuetext")).toBe(
    "2 of 4 emails checked"
  )
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(cancel).toHaveBeenCalledOnce()
  const zip = new Blob()
  reply({ kind: "ready", zip, count: 6, skipped: 1 })
  expect(screen.getByText(messages.archiveCount)).toBeTruthy()
  expect(screen.getByText(messages.archiveSkipped)).toBeTruthy()
  fireEvent.click(screen.getByRole("button", { name: messages.zipDownload }))
  expect(downloadBlob).toHaveBeenCalledWith(zip, "Mail-attachments.zip")
  expect(worker.terminate).toHaveBeenCalledOnce()
})

test("distinguishes an empty result and an unreadable archive", () => {
  const { reply } = openArchive()
  reply({ kind: "ready", zip: null, count: 0, skipped: 0 })
  expect(
    screen.getByText(messages.archiveEmpty, { selector: "p[aria-hidden]" })
  ).toBeTruthy()
  expect(
    screen.queryByRole("button", { name: messages.zipDownload })
  ).toBeNull()
  cleanup()
  const { worker } = openArchive()
  act(() => worker.onerror())
  expect(screen.getByRole("alert").textContent).toBe(messages.archiveFailed)
})
