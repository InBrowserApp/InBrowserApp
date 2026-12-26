import { clearNotebook } from "./core/clear"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await clearNotebook(data).catch(() => "failed"))
}
