import { readFileSync } from "node:fs"
import { join } from "node:path"
import { expect, it, vi } from "vitest"
import { retrace } from "./engine"
import { example } from "./example"

const binary = new Uint8Array(
  readFileSync(join(import.meta.dirname, "vendor/retrace.wasm"))
).buffer
const encode = (text: string) => new TextEncoder().encode(text).buffer

it("matches official R8 output for the outline example", async () => {
  const result = await retrace(binary, encode(example.mapping), example.trace)
  expect(result.partial).toBe(false)
  expect(result.output.trimEnd()).toBe(
    "java.lang.IllegalStateException: Payment method required\n" +
      "    at example.Checkout.submit(Checkout.java:120)"
  )
})

it("recovers inline Kotlin frames and applies exception-specific frame rewrites", async () => {
  const mapping = [
    '# {"id":"com.android.tools.r8.mapping","version":"2.2"}',
    "example.Checkout -> y:",
    '    # {"id":"sourceFile","fileName":"Checkout.kt"}',
    "    4:4:void example.Payment.resolve():33:33 -> b",
    "    4:4:void submit():78 -> b",
    '    # {"id":"com.android.tools.r8.rewriteFrame","conditions":["throws(Ljava/lang/NullPointerException;)"],"actions":["removeInnerFrames(1)"]}',
    "example.Payment -> z:",
    '    # {"id":"sourceFile","fileName":"Payment.kt"}',
  ].join("\n")
  const frame = "\n    at y.b(SourceFile:4)"
  const original = "    at example.Checkout.submit(Checkout.kt:78)"
  const ordinary = "java.lang.IllegalStateException: example"
  const nullPointer = "java.lang.NullPointerException: example"
  expect(
    (await retrace(binary, encode(mapping), ordinary + frame)).output.trimEnd()
  ).toBe(
    ordinary + "\n    at example.Payment.resolve(Payment.kt:33)\n" + original
  )
  expect(
    (
      await retrace(binary, encode(mapping), nullPointer + frame)
    ).output.trimEnd()
  ).toBe(nullPointer + "\n" + original)
})

it("rejects malformed mapping text", async () => {
  await expect(
    retrace(binary, encode('{"not":"a mapping"}'), example.trace)
  ).rejects.toThrow("Invalid mapping")
})

it("flags unsupported mapping metadata without hiding the retraced text", async () => {
  const result = await retrace(
    binary,
    encode(example.mapping.replace('"2.2"', '"9.9"')),
    example.trace
  )
  expect(result.partial).toBe(true)
  expect(result.output).toContain("example.Checkout.submit")
})

it("loads the WASM and mapping file through the worker message handler", async () => {
  const send = vi.spyOn(self, "postMessage").mockImplementation(() => {})
  vi.stubGlobal(
    "fetch",
    vi.fn(async () => new Response(binary))
  )
  try {
    await import("./retrace.worker")
    self.dispatchEvent(
      new MessageEvent("message", {
        data: {
          mapping: new File([example.mapping], "valid.txt"),
          trace: example.trace,
        },
      })
    )
    await vi.waitFor(() =>
      expect(send).toHaveBeenCalledWith({
        output: expect.stringContaining("Checkout.java:120"),
        partial: false,
      })
    )
    self.dispatchEvent(
      new MessageEvent("message", {
        data: {
          mapping: new File(["<not-a-mapping>"], "invalid.txt"),
          trace: example.trace,
        },
      })
    )
    await vi.waitFor(() => expect(send).toHaveBeenCalledWith({ failed: true }))
  } finally {
    send.mockRestore()
    vi.unstubAllGlobals()
  }
})
