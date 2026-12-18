import { convert, type Request } from "./core/tcsv"

self.onmessage = ({ data }: MessageEvent<Request>) => {
  self.postMessage(convert(data))
}
