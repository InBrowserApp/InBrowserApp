import { afterEach, expect, it, vi } from "vitest"
import { sampleMailbox } from "./sample"
import type { Reply } from "./worker"

afterEach(() => vi.unstubAllGlobals())

it("rejects an unextracted archive even when it contains readable messages", async () => {
  const worker = {
    postMessage: vi.fn<(reply: Reply) => void>(),
    onmessage: async (_event: { data: File }) => {},
  }
  vi.stubGlobal("self", worker)
  await import("./worker")
  // An uncompressed member may expose every envelope except the first.
  const data = new File(
    ["PK\x03\x04Mail/Inbox", sampleMailbox()],
    "Takeout.zip"
  )
  await worker.onmessage({ data })
  expect(worker.postMessage).toHaveBeenCalledWith({ kind: "invalid" })
})
