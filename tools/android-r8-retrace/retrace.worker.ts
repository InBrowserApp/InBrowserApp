import { retrace } from "./engine"
import engineUrl from "./vendor/retrace.wasm?url"

export type Request = { mapping: File; trace: string }
export type Response = { output: string; partial: boolean } | { failed: true }

self.addEventListener("message", async (event: MessageEvent<Request>) => {
  const { mapping, trace } = event.data
  try {
    const [engine, bytes] = await Promise.all([
      fetch(engineUrl).then((response) => response.arrayBuffer()),
      mapping.arrayBuffer(),
    ])
    const result = await retrace(engine, bytes, trace)
    self.postMessage(result satisfies Response)
  } catch {
    self.postMessage({ failed: true } satisfies Response)
  }
})
