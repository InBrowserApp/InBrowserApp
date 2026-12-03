import type { Settings, Size } from "./core/layout"

export type Request =
  | { file: File; settings?: never }
  | { settings: Settings; file?: never }

export type Response =
  | { pages: Size[] }
  | { pdf: Blob }
  | { error: "invalidPdf" | "invalidSettings" | "tooManySheets" | "failed" }

export function createTilerWorker() {
  return new Worker(new URL("./workers/tiler.worker.ts", import.meta.url), {
    type: "module",
  })
}

export function requestWorker(worker: Worker, request: Request) {
  return new Promise<Response>((resolve, reject) => {
    worker.onmessage = (event: MessageEvent<Response>) => resolve(event.data)
    worker.onerror = reject
    worker.postMessage(request)
  })
}
