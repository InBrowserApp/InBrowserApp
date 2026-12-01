import { afterEach, expect, it, vi } from "vitest"

afterEach(() => vi.unstubAllGlobals())

it("returns an example through the worker", async () => {
  const worker = {
    onmessage: (_event: MessageEvent<string>) => {},
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  await import("./generate.worker")
  worker.onmessage(
    new MessageEvent("message", {
      data: '{"const":34}',
    })
  )
  expect(worker.postMessage).toHaveBeenCalledWith({
    kind: "success",
    json: "34",
  })
})
