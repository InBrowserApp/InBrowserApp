import type { Bookmark } from "@workspace/pdf-reader/bookmarks"
import { sanitizeOutputBaseName } from "./pdf-document"

export type Chapter = { start: number; end: number; name: string }

export function bookmarkLevels(bookmarks: Bookmark[]) {
  const levels = new Set<number>()
  for (const item of bookmarks) {
    if (item.page !== null) levels.add(item.depth + 1)
  }
  return [...levels].sort((a, b) => a - b)
}

export function chapterFiles(
  bookmarks: Bookmark[],
  level: number,
  pageCount: number,
  labels: { frontMatter: string; untitled: string }
): Chapter[] {
  const titles = new Map<number, string>()
  for (const { page, title, depth } of bookmarks) {
    if (page !== null && depth < level && !titles.get(page)) {
      titles.set(page, title.trim())
    }
  }
  if (!titles.size) return []
  if (!titles.has(1)) titles.set(1, labels.frontMatter)
  const starts = [...titles.keys()].sort((a, b) => a - b)
  const width = Math.max(2, String(starts.length).length)
  return starts.map((start, index) => {
    const title =
      titles.get(start) || labels.untitled.replace("{page}", String(start))
    // Leave space for the index and extension even with four-byte UTF-8 characters.
    const safe = [...sanitizeOutputBaseName(title)]
      .slice(0, 59)
      .join("")
      .trimEnd()
    return {
      start,
      end: (starts[index + 1] ?? pageCount + 1) - 1,
      name: `${String(index + 1).padStart(width, "0")} - ${safe}.pdf`,
    }
  })
}
