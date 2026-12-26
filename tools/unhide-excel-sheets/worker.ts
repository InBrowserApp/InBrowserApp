import { unhide } from "./core/unhide"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await unhide(data))
}
