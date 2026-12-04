import { openImage, preparePreview, renderPreview } from "./image"

type Request = { file: File } | { exposure: number }
let preview: ReturnType<typeof preparePreview> | undefined

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  try {
    if ("file" in data) {
      preview = preparePreview(openImage(await data.file.arrayBuffer()))
    }
    if (!preview) return
    const frame = renderPreview(preview, "exposure" in data ? data.exposure : 0)
    self.postMessage(frame, { transfer: [frame.pixels.buffer] })
  } catch {
    self.postMessage(null)
  }
}
