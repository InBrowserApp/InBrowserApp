import { convert } from "./core/bookmarks"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage({ error: "error" })
  }
}
