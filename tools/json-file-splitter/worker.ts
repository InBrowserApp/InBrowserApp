import { createZip } from "@workspace/archive/write-zip"
import { splitJson, type SplitError, type SplitMode } from "./core/split"

export type Request = { file: File; limit: number; mode: SplitMode }
export type Reply =
  | {
      kind: "ready"
      zip: Blob
      filename: string
      rows: number
      count: number
      largest: number
    }
  | SplitError
  | { kind: "failed" }

async function splitAndZip({ file, limit, mode }: Request): Promise<Reply> {
  if (!Number.isSafeInteger(limit) || limit < 1)
    return { kind: mode === "rows" ? "invalidLimit" : "invalidSize" }
  if (file.size > 100 * 1024 * 1024) return { kind: "fileLimit" }
  const parts = splitJson(
    new Uint8Array(await file.arrayBuffer()),
    file.name,
    limit,
    mode
  )

  if ("kind" in parts) return parts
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
    largest: parts.files.reduce((max, file) => Math.max(max, file.size), 0),
  }
}

self.onmessage = async ({ data }: MessageEvent<Request>) => {
  const reply = await splitAndZip(data).catch((): Reply => ({ kind: "failed" }))
  self.postMessage(reply)
}
