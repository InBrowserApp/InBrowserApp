import { afterEach, expect, it, vi } from "vitest"

import type { Request } from "./convert"

afterEach(() => vi.unstubAllGlobals())

it("retains the input channels for subsequent mix modes", async () => {
  const worker: {
    onmessage?: (event: MessageEvent<Request>) => void
    postMessage: ReturnType<typeof vi.fn>
  } = { postMessage: vi.fn() }
  vi.stubGlobal("self", worker)
  const { encodeMono } = await import("../core/mono")
  await import("./convert")

  const left = Float32Array.of(0.5)
  const right = Float32Array.of(-0.5)
  const channels = { left, right, sampleRate: 48_000 }
  worker.onmessage!(
    new MessageEvent("message", { data: { mode: "mix", channels } })
  )

  const mix = encodeMono(left, right, 48_000, "mix")
  expect(worker.postMessage).toHaveBeenLastCalledWith(
    { mode: "mix", wav: mix },
    { transfer: [mix] }
  )

  worker.onmessage!(new MessageEvent("message", { data: { mode: "right" } }))
  const rightOnly = encodeMono(left, right, 48_000, "right")
  expect(worker.postMessage).toHaveBeenLastCalledWith(
    { mode: "right", wav: rightOnly },
    { transfer: [rightOnly] }
  )
})
