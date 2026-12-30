import {
  exceedsBookmarkLimits,
  writeBookmarks,
  type Result,
} from "@workspace/ui/lib/bookmark-html"
export type { Result }
export async function convert(file: Blob): Promise<Result> {
  if (file.size > 20 * 1024 * 1024) return { error: "large" }
  const text = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  if (exceedsBookmarkLimits(text)) return { error: "large" }
  const roots = JSON.parse(text)?.roots
  if (!roots || typeof roots !== "object" || Array.isArray(roots))
    return { error: "error" }

  return writeBookmarks(Object.values(roots), "chrome")
}
