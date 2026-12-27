import { parse, type Request } from "./core/history"
self.onmessage = async ({ data: { file, order } }: MessageEvent<Request>) => {
  if (file.size > 16 * 1024 * 1024) return self.postMessage("limit")
  try {
    const text = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
    self.postMessage(parse(text, order))
  } catch {
    self.postMessage("invalid")
  }
}
