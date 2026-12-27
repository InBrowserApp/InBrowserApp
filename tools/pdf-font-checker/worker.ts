import { normalizeFontNamesInWorker } from "@workspace/pdf-reader/font-resources"
import { inspect } from "./read"

normalizeFontNamesInWorker()
self.onmessage = async ({ data }: MessageEvent<File>) => {
  self.postMessage(await inspect(data).catch(() => "failed"))
}
