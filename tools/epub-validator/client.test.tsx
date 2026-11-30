import { act, cleanup, fireEvent, render, screen } from "@testing-library/react"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import { downloadBlob } from "@workspace/ui/lib/download-blob"
import Client from "./client"
import messages from "./messages/en.json"
import type { Validation, WorkerReply } from "./types"

vi.mock("@workspace/ui/lib/download-blob", () => ({ downloadBlob: vi.fn() }))

class FakeWorker {
  static instances: FakeWorker[] = []
  onmessage!: (event: { data: WorkerReply }) => void
  onerror!: (event: Event) => void
  terminate = vi.fn()
  postMessage = vi.fn<(file: File) => void>()

  constructor() {
    FakeWorker.instances.push(this)
  }

  finish(data: WorkerReply) {
    act(() => this.onmessage({ data }))
  }
}

const clean: Validation = {
  engineVersion: "0.7.1",
  report: {
    valid: true,
    messages: [],
    errorCount: 0,
    fatalCount: 0,
    warningCount: 0,
    infoCount: 0,
    usageCount: 0,
    elapsedMs: 2,
    version: "3.0",
  },
}

function openFile(input: HTMLElement, name: string) {
  fireEvent.change(input, { target: { files: [new File(["ebook"], name)] } })
  return FakeWorker.instances.at(-1)!
}

beforeEach(() => {
  FakeWorker.instances = []
  vi.stubGlobal("Worker", FakeWorker)
})

afterEach(() => {
  cleanup()
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

it("shows actionable findings and downloads a full report", async () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const worker = openFile(input, "book.EPUB")
  expect(worker.postMessage.mock.calls[0]?.[0].name).toBe("book.EPUB")
  expect(screen.getByRole("status").textContent).toBe(messages.checking)
  const invalid: Validation = {
    ...clean,
    report: {
      ...clean.report,
      valid: false,
      errorCount: 41,
      warningCount: 1,
      messages: [
        { id: "WARN", severity: "warning", message: "Check this" },
        ...Array.from({ length: 41 }, (_, index) => ({
          id: "RSC-007",
          severity: "error" as const,
          message: `Resource missing ${index + 1}`,
          location: { path: "chapter.xhtml", line: 4, column: 6 },
        })),
      ],
    },
  }
  worker.finish(invalid)

  expect(
    screen.getByRole("heading", { name: messages.errorsFound })
  ).toBeTruthy()
  expect(screen.getByRole("list").textContent).toContain("chapter.xhtml:4:6")
  expect(screen.queryByText("Check this")).toBeNull()
  fireEvent.click(screen.getByRole("button", { name: messages.showMore }))
  expect(screen.getByText("Check this")).toBeTruthy()

  fireEvent.click(screen.getByRole("button", { name: messages.download }))
  const [blob, filename] = vi.mocked(downloadBlob).mock.calls[0]!
  expect(filename).toBe("book-validation.json")
  expect(JSON.parse(await blob.text())).toMatchObject({
    file: "book.EPUB",
    engineVersion: invalid.engineVersion,
    messages: invalid.report.messages,
  })
  expect(worker.terminate).toHaveBeenCalledOnce()
})

it("cancels obsolete work and validates a revised file after failure", () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const canceled = openFile(input, "old.epub")
  fireEvent.click(screen.getByRole("button", { name: messages.cancel }))
  expect(canceled.terminate).toHaveBeenCalledOnce()
  canceled.finish(clean)
  expect(screen.getByRole("status").textContent).toBe("")

  const failed = openFile(input, "broken.epub")
  act(() => failed.onerror(new Event("error", { cancelable: true })))
  expect(screen.getByRole("alert").textContent).toBe(messages.failed)
  expect(screen.getByText("broken.epub")).toBeTruthy()

  const obsolete = openFile(input, "another.epub")
  expect(screen.queryByRole("alert")).toBeNull()
  const revised = openFile(input, "revised.epub")
  expect(obsolete.terminate).toHaveBeenCalledOnce()
  obsolete.finish("failed")
  expect(screen.queryByRole("alert")).toBeNull()
  revised.finish(clean)
  expect(screen.getByRole("heading", { name: messages.noIssues })).toBeTruthy()
})

it("shows when an informational finding limits validation coverage", () => {
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  const worker = openFile(input, "encrypted.epub")
  worker.finish({
    ...clean,
    report: {
      ...clean.report,
      infoCount: 1,
      messages: [
        {
          id: "RSC-004",
          severity: "info",
          message: "The encrypted resource could not be checked.",
        },
      ],
    },
  })

  expect(screen.getByRole("status").textContent).toBe(messages.noIssues)
  expect(screen.getByRole("heading", { name: messages.noIssues })).toBeTruthy()
  expect(
    screen.getByText("The encrypted resource could not be checked.")
  ).toBeTruthy()
})

it("shows a worker startup failure beside the selected filename", () => {
  vi.stubGlobal(
    "Worker",
    class {
      constructor() {
        throw new Error("Worker unavailable")
      }
    }
  )
  const { container } = render(<Client messages={messages} lang="en" />)
  const input = container.querySelector<HTMLInputElement>('input[type="file"]')!
  fireEvent.change(input, {
    target: { files: [new File(["ebook"], "book.epub")] },
  })
  expect(screen.getByRole("alert").textContent).toBe(messages.failed)
  expect(screen.getByRole("button", { name: messages.changeFile })).toBeTruthy()
})
