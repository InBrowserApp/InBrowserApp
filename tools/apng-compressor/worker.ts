import { compressApng } from "./core/compression"
import { inspectApng, type Inspection } from "./core/inspection"

export type Action = "inspect" | "compress"
export type Request = { action: Action; file: File }
export type Reply =
  | { kind: "inspected"; info: Inspection }
  | { kind: "compressed"; blob: Blob | null }
  | { kind: "failed" }

self.onmessage = async ({ data: { action, file } }: MessageEvent<Request>) => {
  const reply = (result: Reply) => self.postMessage(result)
  try {
    const buffer = await file.arrayBuffer()
    reply(
      action === "inspect"
        ? { kind: "inspected", info: await inspectApng(buffer) }
        : { kind: "compressed", blob: await compressApng(buffer) }
    )
  } catch {
    reply({ kind: "failed" })
  }
}
