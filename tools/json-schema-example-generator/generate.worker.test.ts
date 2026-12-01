import { afterEach, expect, it, vi } from "vitest"

afterEach(() => vi.unstubAllGlobals())

it("returns an example through the worker", async () => {
  const worker = {
    onmessage: (_event: MessageEvent<{ schema: string; seed: number }>) => {},
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  await import("./generate.worker")
  worker.onmessage(
    new MessageEvent("message", {
      data: { schema: '{"const":34}', seed: 12 },
    })
  )
  expect(worker.postMessage).toHaveBeenCalledWith({
    kind: "success",
    json: "34",
  })
})
