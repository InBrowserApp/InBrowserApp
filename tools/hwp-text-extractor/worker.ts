import { failure, openEngine, type Failure } from "@tool/hwp-viewer/engine"

export type Reply =
  | { text: string }
  | { error: Exclude<Failure, "pageError"> | "noText" }

async function extract(file: File): Promise<Reply> {
  try {
    const doc = await openEngine(
      new Uint8Array(await file.arrayBuffer()),
      "text"
    )
    try {
      // The per-page API can omit table cells or split a paragraph mid-word.
      const text: string = JSON.parse(doc.getTextFileUnicode())
      return text.trim() ? { text } : { error: "noText" }
    } finally {
      doc.free()
    }
  } catch (reason) {
    const error = failure(reason)
    return { error: error === "pageError" ? "invalid" : error }
  }
}

self.onmessage = async ({ data }: MessageEvent<File>) =>
  self.postMessage(await extract(data))
