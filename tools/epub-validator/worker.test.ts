import { readFile } from "node:fs/promises"
import { afterEach, beforeEach, expect, it, vi } from "vitest"
import type { WorkerReply } from "./types"

const workerScope = {
  onmessage: undefined as
    | ((event: { data: File }) => Promise<void>)
    | undefined,
  postMessage: vi.fn<(reply: WorkerReply) => void>(),
}

beforeEach(async () => {
  vi.stubGlobal("self", workerScope)
  vi.resetModules()
  await import("./worker")
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.clearAllMocks()
})

it("checks a packaged EPUB and identifies its version", async () => {
  const bytes = await readFile("tools/epub-validator/fixtures/valid.epub")
  const file = new File([new Uint8Array(bytes)], "valid.epub")
  await workerScope.onmessage!({ data: file })

  expect(workerScope.postMessage).toHaveBeenCalledWith({
    engineVersion: expect.any(String),
    report: expect.objectContaining({
      valid: true,
      version: "3.0",
      errorCount: 0,
      fatalCount: 0,
      warningCount: 0,
    }),
  })
})

it("returns validation errors for damaged bytes", async () => {
  await workerScope.onmessage!({ data: new File(["damaged"], "damaged.epub") })
  expect(workerScope.postMessage).toHaveBeenCalledWith(
    expect.objectContaining({
      report: expect.objectContaining({ valid: false }),
    })
  )
})

it("distinguishes an unreadable file from an invalid EPUB", async () => {
  const file = new File(["data"], "unreadable.epub")
  vi.spyOn(file, "arrayBuffer").mockRejectedValue(new Error("Read failed"))
  await workerScope.onmessage!({ data: file })
  expect(workerScope.postMessage).toHaveBeenCalledWith("failed")
})
