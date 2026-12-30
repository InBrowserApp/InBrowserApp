import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"
import { readHistory } from "@workspace/youtube-history"
export type Result =
  | { error: "large" | "error" | "empty" }
  | { total: number; skipped: number; preview: string[][]; file: Blob }
function previewCell(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}

export async function convert(file: File): Promise<Result> {
  const chunks: BlobPart[] = ["\uFEFF"]
  const batch: string[][] = [
    ["watched_at", "video", "channel", "video_id", "video_url", "channel_url"],
  ]
  const preview: string[][] = []
  function flush() {
    const [first, ...rest] = batch
    chunks.push(
      new Blob([
        writeCsv(
          first!,
          rest,
          /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
        ),
      ])
    )
    batch.length = 0
  }
  const result = await readHistory(file, (entry, id) => {
    const { time, title, channel, url, channelUrl } = entry
    if (preview.length < 10)
      preview.push([time, title, channel].map(previewCell))
    batch.push(
      [time, title, channel, id, url, channelUrl].map(guardCsvDelimiters)
    )
    if (batch.length === 1000) flush()
  })
  if ("error" in result) return result
  if (batch.length) flush()
  return {
    ...result,
    preview,
    file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
  }
}
