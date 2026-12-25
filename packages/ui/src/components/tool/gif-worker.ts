import { processGif, type Request } from "@workspace/raster-image/gif-transform"
self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    self.postMessage(await processGif(data))
  } catch {
    self.postMessage({ kind: data.size ? "failed" : "invalid" })
  }
}
