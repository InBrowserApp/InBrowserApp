import type { Request, Result } from "./protocol"

export async function convertPdf(
  file: File,
  pages: number[],
  signal: AbortSignal
) {
  const bytes = await file.arrayBuffer()
  signal.throwIfAborted()
  const worker = new Worker(new URL("./engine.worker.ts", import.meta.url), {
    type: "module",
  })
  let cancel: (() => void) | undefined
  try {
    return await new Promise<Result>((resolve, reject) => {
      cancel = () => reject(signal.reason)
      signal.addEventListener("abort", cancel, { once: true })
      worker.onmessage = ({ data }: MessageEvent<Result>) => resolve(data)
      worker.onerror = worker.onmessageerror = () =>
        resolve({ status: "convertError" })
      worker.postMessage({ bytes, pages } satisfies Request, [bytes])
    })
  } finally {
    if (cancel) signal.removeEventListener("abort", cancel)
    worker.terminate()
  }
}
