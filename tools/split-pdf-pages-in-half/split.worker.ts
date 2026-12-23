import { split, type Request } from "./core/split"
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await split(data))
  } catch {
    self.postMessage(null)
  }
}
