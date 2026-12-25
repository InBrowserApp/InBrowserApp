import { extract, type Request } from "./core/links"
self.onmessage = ({ data }: MessageEvent<Request>) =>
  self.postMessage(extract(data))
