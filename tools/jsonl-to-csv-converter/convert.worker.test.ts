import { afterEach, expect, it, vi } from "vitest"

import type { ConversionOptions } from "./core/convert"

afterEach(() => vi.unstubAllGlobals())

it("returns the conversion result to the main thread", async () => {
  const worker = {
    onmessage: (
      _event: MessageEvent<{ source: string; options: ConversionOptions }>
    ) => {},
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  await import("./convert.worker")

  worker.onmessage(
    new MessageEvent("message", {
      data: {
        source: '{"key":"value"}',
        options: { delimiter: ",", escapeFormulas: true },
      },
    })
  )

  expect(worker.postMessage).toHaveBeenCalledWith({
    kind: "success",
    csv: "key\r\nvalue",
    rows: 1,
    columns: 1,
  })
})
