import { readHtml } from "./html"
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

function checkCount(count: number) {
  if (count > 250000) throw new RangeError()
}

export async function readHistory(
  file: File,
  visit: (entry: Entry, id: string) => void
): Promise<
  { error: "large" | "error" | "empty" } | { total: number; skipped: number }
> {
  if (file.size > 64 * 1024 * 1024) return { error: "large" }
  let total = 0,
    skipped = 0
  function append(entry: Entry) {
    checkCount(total + skipped + 1)
    const id = videoId(entry.url)
    if (!id) {
      skipped++
      return
    }
    visit(entry, id)
    total++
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
  return { total, skipped }
}
