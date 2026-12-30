import { convert, type Request } from "./core/messages"
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage({ error: "error" })
  }
}
