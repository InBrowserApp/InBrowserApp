import { inspect } from "./core/contacts"
self.onmessage = async ({ data }: MessageEvent<File>) =>
  self.postMessage(await inspect(data))
