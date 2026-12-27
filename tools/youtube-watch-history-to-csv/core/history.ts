import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"
import { readHtml } from "./html"

export type Result =
  | { error: "large" | "error" | "empty" }
  | { total: number; skipped: number; preview: string[][]; file: Blob }
export type Entry = {
  time: string
  title: string
  url: string
  channel: string
  channelUrl: string
}

function videoId(url: string) {
  let link: URL
  try {
    link = new URL(url)
  } catch {
    return
  }
  if (!/^https?:$/.test(link.protocol) || link.username || link.password) return
  const host = link.hostname
  const path = link.pathname
  let id: string | null | undefined
  if (host === "youtu.be") id = path.slice(1)
  else if (/^(?:(?:www|music|m)\.)?youtube\.com$/.test(host)) {
    id =
      path === "/watch"
        ? link.searchParams.get("v")
        : path.match(/^\/(?:shorts|live|embed)\/([^/]+)\/?$/)?.[1]
  }
  return id && /^[\w-]{11}$/.test(id) ? id : undefined
}

function string(value: unknown) {
  return typeof value === "string" ? value : ""
}
function jsonEntry(value: unknown): Entry {
  const item = value as Record<string, unknown> | null
  const sub = Array.isArray(item?.subtitles) ? item.subtitles[0] : undefined
  return {
    time: string(item?.time),
    title: string(item?.title),
    url: string(item?.titleUrl),
    channel: string(sub?.name),
    channelUrl: string(sub?.url),
  }
}

function previewCell(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}

function checkCount(count: number) {
  if (count > 250000) throw new RangeError()
}

export async function convert(file: File): Promise<Result> {
  if (file.size > 64 * 1024 * 1024) return { error: "large" }
  const chunks: BlobPart[] = ["\uFEFF"]
  const batch: string[][] = [
    ["watched_at", "video", "channel", "video_id", "video_url", "channel_url"],
  ]
  const preview: string[][] = []
  let total = 0,
    skipped = 0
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
  function append(entry: Entry) {
    checkCount(total + skipped + 1)
    const id = videoId(entry.url)
    if (!id) {
      skipped++
      return
    }
    const { time, title, channel, url, channelUrl } = entry
    if (total < 10) preview.push([time, title, channel].map(previewCell))
    total++
    batch.push(
      [time, title, channel, id, url, channelUrl].map(guardCsvDelimiters)
    )
    if (batch.length === 1000) flush()
  }
  try {
    const text = new TextDecoder("utf-8", { fatal: true })
      .decode(await file.arrayBuffer())
      .trimStart()
    if (text.startsWith("<")) readHtml(text, append)
    else {
      const values: unknown = JSON.parse(text)
      if (!Array.isArray(values)) return { error: "empty" }
      checkCount(values.length)
      for (const value of values) append(jsonEntry(value))
    }
  } catch (error) {
    return { error: error instanceof RangeError ? "large" : "error" }
  }
  if (!total) return { error: "empty" }
  if (batch.length) flush()
  return {
    total,
    skipped,
    preview,
    file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
  }
}
