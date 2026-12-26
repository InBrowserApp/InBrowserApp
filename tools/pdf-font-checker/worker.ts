import { inspect } from "./read"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await inspect(data).catch(() => "failed"))
}
