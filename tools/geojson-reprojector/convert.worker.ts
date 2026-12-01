import { runBatch, type Job, type Result } from "./batch"

globalThis.onmessage = async ({ data }: MessageEvent<Job>) => {
  try {
    const result = await runBatch(data)
    const transfer =
      "archive" in result && result.archive ? [result.archive.buffer] : []
    globalThis.postMessage(result, { transfer })
  } catch {
    globalThis.postMessage({ error: "batchError" } satisfies Result)
  }
}
