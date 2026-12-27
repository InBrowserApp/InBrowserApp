import { convert } from "./core/convert"
self.onmessage = ({ data }: MessageEvent<string>) =>
  self.postMessage(convert(data))
