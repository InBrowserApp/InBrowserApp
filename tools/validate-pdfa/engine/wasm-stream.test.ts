// @vitest-environment node

import { gzipSync } from "node:zlib"
import { describe, expect, it } from "vitest"

import { wasmStream } from "./wasm-stream"

describe("browser validator asset transport", () => {
  const wasm = Uint8Array.of(0, 0x61, 0x73, 0x6d, 1, 0, 0, 0)
  const gzip = Uint8Array.from(gzipSync(wasm))
  const cases = {
    "gzip delivered as an asset": gzip,
    "WASM decoded by Fetch from Content-Encoding": wasm,
  }

  it.each(Object.entries(cases))("compiles %s", async (_, bytes) => {
    const source = new ReadableStream<Uint8Array<ArrayBuffer>>({
      start(controller) {
        controller.enqueue(bytes.slice(0, 1))
        controller.enqueue(bytes.slice(1))
        controller.close()
      },
    })
    const body = await wasmStream(source)
    const compiled = await WebAssembly.compileStreaming(
      new Response(body, { headers: { "Content-Type": "application/wasm" } })
    )
    expect(compiled).toBeInstanceOf(WebAssembly.Module)
  })
})
