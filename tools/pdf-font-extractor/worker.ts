import { createZip } from "@workspace/archive/write-zip"
import { normalizeFontNamesInWorker } from "@workspace/pdf-reader/font-resources"
import { extract } from "./extract"

normalizeFontNamesInWorker()
self.onmessage = async ({ data }: MessageEvent<File | File[]>) => {
  if (Array.isArray(data)) {
    const archive = await createZip(
      data.map((file) => ({ path: file.name, file })),
      0,
      new AbortController().signal,
      () => {}
    ).catch(() => null)
    self.postMessage(archive)
  } else {
    self.postMessage(await extract(data).catch(() => "failed"))
  }
}
