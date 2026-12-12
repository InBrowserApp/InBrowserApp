import { scan } from "./core/redact"

self.onmessage = ({ data }: MessageEvent<string>) => {
  const result = scan(data)
  self.postMessage(result, {
    transfer: typeof result === "string" ? [] : [result.spans.buffer],
  })
}
