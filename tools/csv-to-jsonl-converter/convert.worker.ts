import { convert } from "./core/jsonl"

self.onmessage = ({ data }: MessageEvent<Parameters<typeof convert>>) => {
  self.postMessage(convert(...data))
}
