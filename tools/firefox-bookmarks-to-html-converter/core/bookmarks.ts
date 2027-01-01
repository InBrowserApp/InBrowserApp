import {
  exceedsBookmarkLimits,
  writeBookmarks,
  type Result,
} from "@workspace/ui/lib/bookmark-html"
export type { Result }
import { unpack } from "@workspace/ui/lib/moz-lz4"
const maxSize = 20 * 1024 * 1024
export async function convert(file: Blob): Promise<Result> {
  if (file.size > maxSize) return { error: "large" }
  const bytes = unpack(new Uint8Array(await file.arrayBuffer()), maxSize)
  if (bytes === "large") return { error: "large" }
  if (!bytes) return { error: "error" }
  const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
  if (exceedsBookmarkLimits(text)) return { error: "large" }
  const root = JSON.parse(text)
  if (
    !Array.isArray(root?.children) ||
    (root.root !== "placesRoot" && root.guid !== "root________")
  )
    return { error: "error" }
  return writeBookmarks(root.children, "firefox")
}
