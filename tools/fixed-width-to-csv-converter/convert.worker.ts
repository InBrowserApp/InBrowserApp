import { convert, type Request } from "./core/convert"

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage({ kind: "error" })
  }
}
