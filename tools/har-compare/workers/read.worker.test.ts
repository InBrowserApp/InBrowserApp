import { afterEach, describe, expect, it, vi } from "vitest"

afterEach(() => vi.unstubAllGlobals())

describe("HAR reader worker", () => {
  it("returns parsed requests and distinguishes read and parse failures", async () => {
    const worker = {
      postMessage: vi.fn(),
      onmessage: undefined as
        | ((event: MessageEvent<File>) => Promise<void>)
        | undefined,
    }
    vi.stubGlobal("self", worker)
    await import("./read.worker")
    const send = (text: File["text"]) =>
      worker.onmessage!(new MessageEvent("message", { data: { text } as File }))
    await send(async () => '{"log":{"entries":[]}}')
    expect(worker.postMessage).toHaveBeenLastCalledWith({ requests: [] })
    await send(async () => "not HAR")
    expect(worker.postMessage).toHaveBeenLastCalledWith({ error: "invalidHar" })
    await send(() => Promise.reject(new Error("unreadable")))
    expect(worker.postMessage).toHaveBeenLastCalledWith({ error: "readFailed" })
  })
})
