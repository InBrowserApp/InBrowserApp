import { indexMbox } from "@workspace/email/mbox"
import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"

export type Reply =
  | {
      kind: "ready"
      count: number
      headersTruncated: boolean
      preview: string[][]
      csv: Blob
    }
  | { kind: "invalid" | "failed" }

self.onmessage = async ({ data }: MessageEvent<File>) => {
  let reply: Reply
  try {
    // A stored ZIP member can contain valid-looking messages after the first one.
    const prefix = new TextDecoder("utf-8", { ignoreBOM: true }).decode(
      await data.slice(0, 512).arrayBuffer()
    )
    const start = /^\uFEFF?(?:\r?\n)*(?=From )/.exec(prefix)
    if (!start) throw new Error("invalid")
    const offset = new TextEncoder().encode(start[0]).length
    let headersTruncated = false
    const entries = await indexMbox(offset ? data.slice(offset) : data, {
      includeId: true,
      onHeaderLimit: () => {
        headersTruncated = true
      },
    })
    if (entries[0]!.recordStart !== 0) throw new Error("invalid")
    const parts: BlobPart[] = ["\uFEFFDate,From,To,Subject,Message-ID\r\n"]
    let preview: string[][] = []
    // Encode in batches to avoid a single string as large as the full export.
    for (let i = 0; i < entries.length; i += 1000) {
      const rows = entries
        .slice(i, i + 1000)
        .map(({ date, from, to, subject, messageId }) =>
          [date, from, to, subject, messageId ?? ""].map(guardCsvDelimiters)
        )
      const batch = csvPreview(rows)
      if (i === 0) preview = batch.preview.map((row) => row.map(previewCell))
      parts.push(new Blob([batch.csv, "\r\n"]))
    }
    reply = {
      kind: "ready",
      count: entries.length,
      headersTruncated,
      preview,
      csv: new Blob(parts, { type: "text/csv;charset=utf-8" }),
    }
  } catch (error) {
    reply = {
      kind:
        error instanceof Error && error.message === "invalid"
          ? "invalid"
          : "failed",
    }
  }
  self.postMessage(reply)
}
