import { afterEach, expect, it, vi } from "vitest"

afterEach(() => vi.unstubAllGlobals())

it("reads UTF-8 files while keeping BOMs visible and reporting invalid bytes", async () => {
  const worker = {
    onmessage: (_event: MessageEvent<File>) => Promise.resolve(),
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  await import("./read.worker")

  await worker.onmessage(
    new MessageEvent("message", {
      data: new File(['\uFEFF{"log":"日本語"}\r\nnull'], "log.ndjson"),
    })
  )

  expect(worker.postMessage).toHaveBeenLastCalledWith({
    lines: [
      { number: 1, raw: '\uFEFF{"log":"日本語"}', error: { kind: "bom" } },
      { number: 2, raw: "null", error: null },
    ],
    invalid: [
      { number: 1, raw: '\uFEFF{"log":"日本語"}', error: { kind: "bom" } },
    ],
  })

  await worker.onmessage(
    new MessageEvent("message", {
      data: new File([new Uint8Array([0xff])], "invalid.ndjson"),
    })
  )
  expect(worker.postMessage).toHaveBeenLastCalledWith(null)
})
