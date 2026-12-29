import { openFiles } from "./core/open"
import type { Labels } from "./core/open"

self.onmessage = async ({
  data,
}: MessageEvent<{ files: File[]; labels: Labels }>) => {
  try {
    self.postMessage(await openFiles(data.files, data.labels))
  } catch {
    self.postMessage("invalid")
  }
}
