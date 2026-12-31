import { convert, type Request } from "./core/birthdays"
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage("failed")
  }
}
