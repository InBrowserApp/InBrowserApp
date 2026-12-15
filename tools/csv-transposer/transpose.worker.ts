import { transpose, type Request } from "./core/transpose"

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await transpose(data))
  } catch {
    self.postMessage({ kind: "failed" })
  }
}
