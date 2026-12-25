import { extract } from "./read"

self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await extract(data).catch(() => "failed"))
}
