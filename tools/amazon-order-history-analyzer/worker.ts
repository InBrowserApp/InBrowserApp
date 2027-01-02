import { parse } from "./core/stats"
self.onmessage = async ({ data: file }: MessageEvent<File>) => {
  if (file.size > 32 * 1024 * 1024) return self.postMessage("limit")
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
    self.postMessage(parse(text))
  } catch {
    self.postMessage("invalid")
  }
}
