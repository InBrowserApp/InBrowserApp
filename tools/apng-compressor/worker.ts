import { readApngPreview } from "@workspace/raster-image/apng-preview"
import { compressApng } from "./core/compression"

export type Action = "inspect" | "compress"
export type Request = { action: Action; file: File }
export type Reply =
  | { kind: "inspected"; poster: Blob }
  | { kind: "compressed"; blob: Blob | null }
  | { kind: "failed" }

self.onmessage = async ({ data: { action, file } }: MessageEvent<Request>) => {
  const reply = (result: Reply) => self.postMessage(result)
  try {
    const buffer = await file.arrayBuffer()
    if (action === "inspect") {
      const { poster } = await readApngPreview(buffer)
      reply({ kind: "inspected", poster })
    } else {
      reply({ kind: "compressed", blob: await compressApng(buffer) })
    }
  } catch {
    reply({ kind: "failed" })
  }
}
