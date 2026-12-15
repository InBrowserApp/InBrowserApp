import { afterEach, expect, test, vi } from "vitest"
import type { Request } from "./core/convert"

afterEach(() => vi.unstubAllGlobals())

test("returns a complete conversion to the editor", async () => {
  const worker = {
    onmessage: (_event: MessageEvent<Request>) => {},
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  await import("./convert.worker")
  worker.onmessage(
    new MessageEvent("message", { data: { input: "[1,2]", from: "JSON" } })
  )
  expect(worker.postMessage).toHaveBeenCalledWith({
    kind: "success",
    count: 2,
    text: "1\n2\n",
  })
})
