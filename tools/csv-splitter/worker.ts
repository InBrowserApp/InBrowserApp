import { createZip } from "@workspace/archive/write-zip"
import { splitCsv, type SplitError } from "./core/split"

export type Request = { file: File; limit: number }
export type Reply =
  | { kind: "ready"; zip: Blob; filename: string; rows: number; count: number }
  | { kind: SplitError | "failed" }

async function splitAndZip({ file, limit }: Request): Promise<Reply> {
  const parts = splitCsv(
    new Uint8Array(await file.arrayBuffer()),
    file.name,
    limit
  )
  if (typeof parts === "string") return { kind: parts }

  const zip = await createZip(
    parts.files.map((part) => ({ path: part.name, file: part })),
    3,
    new AbortController().signal,
    () => {}
  )
  return {
    kind: "ready",
    zip,
    filename: parts.zipName,
    rows: parts.totalRows,
    count: parts.files.length,
  }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const reply = await splitAndZip(data).catch((): Reply => ({ kind: "failed" }))
  self.postMessage(reply)
}
