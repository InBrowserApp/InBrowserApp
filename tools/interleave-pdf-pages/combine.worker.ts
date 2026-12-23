import { combine, type Request } from "./core/combine"
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await combine(data))
  } catch {
    self.postMessage(null)
  }
}
