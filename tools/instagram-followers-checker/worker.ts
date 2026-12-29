import { analyze } from "./core/compare"
self.onmessage = async ({ data }: MessageEvent<File[]>) => {
  try {
    self.postMessage(await analyze(data))
  } catch {
    self.postMessage("invalid")
  }
}
