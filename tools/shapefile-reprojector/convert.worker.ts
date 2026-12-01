import { runBatch, type Job, type Result } from "./batch"

globalThis.onmessage = async ({ data }: MessageEvent<Job>) => {
  try {
    const result = await runBatch(data)
    const transfer: ArrayBuffer[] = []
    if ("items" in result) {
      for (const item of result.items) {
        if ("data" in item) transfer.push(item.data.buffer)
      }
      if (result.archive) transfer.push(result.archive.buffer)
    }
    globalThis.postMessage(result, { transfer })
  } catch {
    globalThis.postMessage({ error: "batchError" } satisfies Result)
  }
}
