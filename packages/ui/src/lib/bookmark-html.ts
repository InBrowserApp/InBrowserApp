export type Result =
  | { error: "error" | "large" }
  | { error: "empty"; skipped: number }
  | { file: Blob; total: number; skipped: number; preview: string[][] }

// Check structure before JSON.parse allocates arrays and objects, even in
// ignored metadata. Each folder normally takes a node and a children array.
export function exceedsBookmarkLimits(text: string) {
  let depth = 0
  let containers = 0
  let quoted = false
  for (let i = 0; i < text.length; i++) {
    const c = text[i]
    if (c === '"') quoted = !quoted
    else if (quoted) {
      if (c === "\\") i++
    } else if (c === "[" || c === "{") {
      if (++depth > 128 || ++containers > 500_000) return true
    } else if (c === "]" || c === "}") depth--
  }
  return false
}

function previewCell(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function dateAttribute(key: string, micros: unknown) {
  return typeof micros === "number" &&
    Number.isSafeInteger(micros) &&
    micros >= 1000000
    ? ` ${key}="${Math.floor(micros / 1000000)}"`
    : ""
}

function webAddress(value: unknown) {
  if (
    typeof value !== "string" ||
    !/^https?:\/\/[^/\s]/i.test(value) ||
    /[\s\p{Cc}\\]/u.test(value)
  )
    return
  try {
    const url = new URL(value)
    if (url.username || url.password || /[,;]/.test(url.hostname)) return
    return url.href
  } catch {
    return
  }
}

export function writeBookmarks(
  entries: unknown[],
  format: "chrome" | "firefox"
): Result {
  const firefox = format === "firefox"
  const lines = [
    "<!DOCTYPE NETSCAPE-Bookmark-file-1>",
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    "<TITLE>Bookmarks</TITLE>",
    "<H1>Bookmarks</H1>",
    "<DL><p>",
  ]
  const preview: string[][] = []
  let total = 0
  let skipped = 0
  let count = 0
  const path: string[] = []

  function visit(value: unknown): boolean {
    if (++count > 100000) return false
    if (value && typeof value === "object") {
      const node = value as Record<string, unknown>
      // Older Firefox backups repeat tagged links under a separate index.
      if (firefox && node.root === "tagsFolder") return true
      const dates = firefox
        ? dateAttribute("ADD_DATE", node.dateAdded) +
          dateAttribute("LAST_MODIFIED", node.lastModified)
        : ""
      const titleValue = firefox ? node.title : node.name
      const name =
        typeof titleValue === "string"
          ? titleValue.replace(/\p{Cc}+/gu, " ")
          : undefined
      const isFolder = firefox
        ? node.type === "text/x-moz-place-container" || node.typeCode === 2
        : node.type === "folder"
      const isLink = firefox
        ? node.type === "text/x-moz-place" || node.typeCode === 1
        : node.type === "url"
      // Firefox omits children on empty folders, including empty toolbar roots.
      const children =
        isFolder && firefox && node.children === undefined ? [] : node.children
      if (isFolder && Array.isArray(children)) {
        if (path.length >= 50) return false
        const folder = name ?? ""
        lines.push(`<DT><H3${dates}>${escapeHtml(folder)}</H3>`, "<DL><p>")
        path.push(previewCell(folder))
        if (!children.every(visit)) return false
        path.pop()
        lines.push("</DL><p>")
        return true
      }
      const url = isLink && webAddress(firefox ? node.uri : node.url)
      if (url) {
        const title = name ?? url
        lines.push(
          `<DT><A HREF="${escapeHtml(url)}"${dates}>${escapeHtml(title)}</A>`
        )
        total++
        if (preview.length < 20)
          preview.push([title, url, path.join(" / ")].map(previewCell))
        return true
      }
    }
    skipped++
    return true
  }
  if (!entries.every(visit)) return { error: "large" }
  if (!total) return { error: "empty", skipped }
  lines.push("</DL><p>", "")
  return {
    file: new Blob([lines.join("\n")], { type: "text/html;charset=utf-8" }),
    total,
    skipped,
    preview,
  }
}
