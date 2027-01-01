import { writeBookmarks, type Result } from "@workspace/ui/lib/bookmark-html"
import { exceedsJsonLimits } from "@workspace/ui/lib/json-limits"
import { unpack } from "@workspace/ui/lib/moz-lz4"

const limit = 32 * 1024 * 1024

type Tab = {
  isPrivate?: boolean
  entries?: { url?: string; title?: string }[]
  index?: number
}

function activePage(tab: Tab | null) {
  if (tab?.isPrivate || !Array.isArray(tab?.entries)) return null
  // Firefox uses a one-based index, defaulting to the last history entry.
  const { entries, index } = tab
  const position = index === undefined || index === 0 ? entries.length : index
  if (!Number.isInteger(position) || position < 1 || position > entries.length)
    return null
  const entry = entries[position - 1]
  const title = typeof entry?.title === "string" ? entry.title.trim() : ""
  return { type: "url", url: entry?.url, name: title || undefined }
}

export async function convert(file: Blob): Promise<Result> {
  if (file.size > limit) return { error: "large" }
  const bytes = unpack(new Uint8Array(await file.arrayBuffer()), limit)
  if (bytes === "large") return { error: "large" }
  if (!bytes) return { error: "error" }
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  if (exceedsJsonLimits(text, 1_000_000)) return { error: "large" }
  const windows = JSON.parse(text)?.windows
  if (!Array.isArray(windows)) return { error: "error" }
  const folders = []
  let count = 0
  for (const [i, win] of windows.entries()) {
    if (win?.isPrivate || !Array.isArray(win?.tabs) || !win.tabs.length)
      continue
    count += 1 + win.tabs.length
    if (count > 100_000) return { error: "large" }
    folders.push({
      type: "folder",
      name: `Firefox ${i + 1}`,
      children: win.tabs.map(activePage),
    })
  }
  return writeBookmarks(folders, "chrome")
}
