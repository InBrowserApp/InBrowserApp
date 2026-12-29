import { openExport } from "@tool/whatsapp-chat-viewer/open-export"
import { dateOf, type DateOrder } from "@tool/whatsapp-chat-viewer/transcript"
import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"

export type Request = { file: File; order: DateOrder }
export type Result =
  | { error: "noTranscript" | "unrecognized" | "large" | "readError" }
  | {
      file: Blob
      total: number
      preview: string[][]
      order: DateOrder
      ambiguous: boolean
    }

function shorten(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}

export async function convert({ file, order }: Request): Promise<Result> {
  const chat = await openExport(file, order, 16 * 1024 * 1024).catch(
    (e: unknown) =>
      e instanceof RangeError ? ("large" as const) : ("readError" as const)
  )
  if (typeof chat === "string") return { error: chat }
  const { messages, dateOrder, ambiguous } = chat
  const preview: string[][] = []
  const chunks: BlobPart[] = ["\uFEFF"]
  let batch: string[][] = [["Date", "Time", "Sender", "Message"]]
  function flush() {
    const [first, ...rest] = batch
    chunks.push(
      writeCsv(
        first!,
        rest,
        /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
      )
    )
    batch = []
  }
  for (const message of messages) {
    const row = [
      dateOf(message, dateOrder),
      message.time,
      message.sender ?? "",
      message.text,
    ]
    if (preview.length < 10) preview.push(row.map(shorten))
    batch.push(row.map(guardCsvDelimiters))
    if (batch.length >= 1000) flush()
  }
  if (batch.length) flush()
  return {
    file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
    total: messages.length,
    preview,
    order: dateOrder,
    ambiguous,
  }
}
