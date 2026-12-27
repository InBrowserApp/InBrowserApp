import { openFiles, type Input } from "./core/open"
self.onmessage = async ({ data }: MessageEvent<Input>) => {
  try {
    self.postMessage(await openFiles(data))
  } catch {
    self.postMessage("invalid")
  }
}
