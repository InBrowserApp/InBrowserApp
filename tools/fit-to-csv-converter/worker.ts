import { convert } from "./convert"
self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage("invalid")
  }
}
