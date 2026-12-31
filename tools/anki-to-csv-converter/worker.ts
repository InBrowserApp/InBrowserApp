import { convert } from "./core/package"
import type { Request } from "./core/notes"
self.onmessage = async ({ data }: MessageEvent<Request>) =>
  self.postMessage(await convert(data))
