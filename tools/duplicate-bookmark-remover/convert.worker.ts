import { convert, type Input } from "./core/bookmarks"
self.onmessage = async ({ data }: MessageEvent<Input>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage({ error: "error" })
  }
}
