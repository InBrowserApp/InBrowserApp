import { convert } from "./core/ris"
self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage({ error: "error" })
  }
}
