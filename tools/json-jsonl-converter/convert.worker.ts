import { convert, type Request } from "./core/convert"

self.onmessage = ({ data }: MessageEvent<Request>) => {
  self.postMessage(convert(data))
}
