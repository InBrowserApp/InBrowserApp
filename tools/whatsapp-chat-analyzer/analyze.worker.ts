import { analyze, type Request } from "./core/chat"
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await analyze(data))
  } catch {
    self.postMessage({ error: "readError" })
  }
}
