import { readCapture } from "./capture"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await readCapture(data))
  } catch {
    self.postMessage(null)
  }
}
