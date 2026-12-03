import { createZip } from "@workspace/archive/write-zip"
import { splitCsv, type SplitError } from "./core/split"

export type Request = { file: File; limit: number }
export type Reply =
  | { kind: "ready"; zip: Blob; filename: string; rows: number; count: number }
  | { kind: SplitError | "failed" }

self.onmessage = async ({ data: { file, limit } }: MessageEvent<Request>) => {
  let reply: Reply
  try {
    const parts = splitCsv(
      new Uint8Array(await file.arrayBuffer()),
      file.name,
      limit
    )
    if (typeof parts === "string") {
      reply = { kind: parts }
    } else {
      const zip = await createZip(
        parts.files.map((file) => ({ path: file.name, file })),
        3,
        new AbortController().signal,
        () => {}
      )
      reply = {
        kind: "ready",
        zip,
        filename: parts.zipName,
        rows: parts.totalRows,
        count: parts.files.length,
      }
    }
  } catch {
    reply = { kind: "failed" }
  }
  self.postMessage(reply)
}
