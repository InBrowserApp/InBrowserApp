// @vitest-environment node
import { afterEach, expect, test, vi } from "vitest"
import type { Request } from "./core/chat"

afterEach(() => {
  vi.unstubAllGlobals()
})

test("posts only aggregate results and reports an unexpected worker failure", async () => {
  const worker = {
    postMessage: vi.fn(),
    onmessage: undefined as
      | undefined
      | ((e: MessageEvent<Request>) => Promise<void>),
  }
  vi.stubGlobal("self", worker)
  await import("./analyze.worker")
  const data: Request = {
    file: new File(["2026-01-15, 15:00 - Alex: private"], "chat.txt"),
    order: "dayFirst",
  }
  const event = new MessageEvent("message", { data })
  await worker.onmessage!(event)
  expect(worker.postMessage).toHaveBeenCalledWith(
    expect.objectContaining({ total: 1 })
  )
  expect(JSON.stringify(worker.postMessage.mock.calls)).not.toContain("private")
  worker.postMessage.mockImplementationOnce(() => {
    throw new Error("Unable to post")
  })
  await worker.onmessage!(event)
  expect(worker.postMessage).toHaveBeenLastCalledWith({ error: "readError" })
})
