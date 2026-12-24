import { merge } from "./core/merge"
self.onmessage = async ({ data }: MessageEvent<File[]>) => {
  try {
    self.postMessage(await merge(data))
  } catch {
    self.postMessage({ error: "failed" })
  }
}
