import { repair } from "./core/repair"

self.onmessage = ({ data }: MessageEvent<string>) => {
  self.postMessage(repair(data))
}
