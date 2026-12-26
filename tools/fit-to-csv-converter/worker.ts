import { convert, FitLimitError } from "./convert"
self.onmessage = async ({ data }: MessageEvent<File>) => {
  try {
    self.postMessage(await convert(data))
  } catch (error) {
    self.postMessage(error instanceof FitLimitError ? "limit" : "invalid")
  }
}
