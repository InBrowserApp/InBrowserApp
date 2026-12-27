import { analyze } from "./core/history"
self.onmessage = async ({ data }: MessageEvent<File[]>) => {
  try {
    self.postMessage(await analyze(data))
  } catch {
    self.postMessage("invalid")
  }
}
