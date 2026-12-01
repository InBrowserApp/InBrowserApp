import { expect, it, vi } from "vitest"
import { sampleRate } from "./core/contour"

it("posts a transferable contour for the audio samples", async () => {
  const worker = {
    onmessage: (_event: MessageEvent<Float32Array>) => {},
    postMessage: vi.fn(),
  }
  vi.stubGlobal("self", worker)
  try {
    await import("./worker")
    worker.onmessage(
      new MessageEvent("message", { data: new Float32Array(sampleRate) })
    )
    const [contour, options] = worker.postMessage.mock.calls[0]!
    expect(contour).toMatchObject({ duration: 1 })
    expect(options.transfer).toEqual([contour.pitches.buffer])
  } finally {
    vi.unstubAllGlobals()
  }
})
