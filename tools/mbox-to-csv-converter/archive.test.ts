import { afterEach, expect, it, vi } from "vitest"
import { sampleMailbox } from "./sample"
import type { Reply } from "./worker"

afterEach(() => vi.unstubAllGlobals())

async function read(prefix: string) {
  const worker = {
    postMessage: vi.fn<(reply: Reply) => void>(),
    onmessage: async (_event: { data: File }) => {},
  }
  vi.stubGlobal("self", worker)
  vi.resetModules()
  await import("./worker")
  await worker.onmessage({ data: new File([prefix, sampleMailbox()], "Inbox") })
  return worker.postMessage.mock.calls[0]![0]
}

it("rejects an unextracted archive even when it contains readable messages", async () => {
  // An uncompressed member may expose every envelope except the first.
  expect(await read("PK\x03\x04Mail/Inbox")).toEqual({ kind: "invalid" })
})

it("retains the first message after a UTF-8 BOM and blank lines", async () => {
  expect(await read("\uFEFF\r\n")).toMatchObject({ kind: "ready", count: 2 })
})

it("refuses a partial index if the first envelope is unrecognized", async () => {
  expect(await read("From malformed\nSubject: Missed\n\n")).toEqual({
    kind: "invalid",
  })
})
