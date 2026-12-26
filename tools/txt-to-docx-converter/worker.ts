import { convert, type Options } from "./convert"

self.onmessage = async ({ data }: MessageEvent<Options>) => {
  try {
    self.postMessage(await convert(data))
  } catch {
    self.postMessage(null)
  }
}
