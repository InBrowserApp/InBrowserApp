import { merge, type Request } from "./core/merge"
self.onmessage = async ({ data }: MessageEvent<Request>) =>
  self.postMessage(await merge(data).catch(() => "failed"))
