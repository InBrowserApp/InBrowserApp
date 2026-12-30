export type Result =
  | { error: "error" | "large" }
  | { error: "empty"; skipped: number }
  | { file: Blob; total: number; skipped: number; preview: string[][] }

function label(value: unknown) {
  return typeof value === "string" ? value.replace(/\p{Cc}+/gu, " ").trim() : ""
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

export async function convert(file: Blob): Promise<Result> {
  if (file.size > 20 * 1024 * 1024) return { error: "large" }
  const text = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  const roots = JSON.parse(text)?.roots
  if (!roots || typeof roots !== "object" || Array.isArray(roots))
    return { error: "error" }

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
    if (value && typeof value === "object" && "type" in value) {
      const name = label("name" in value && value.name)
      if (
        value.type === "folder" &&
        "children" in value &&
        Array.isArray(value.children)
      ) {
        if (path.length >= 50) return false
        lines.push(`<DT><H3>${escapeHtml(name)}</H3>`, "<DL><p>")
        path.push(previewCell(name))
        if (!value.children.every(visit)) return false
        path.pop()
        lines.push("</DL><p>")
        return true
      }
      const url =
        value.type === "url" && "url" in value && webAddress(value.url)
      if (url) {
        const title =
          "name" in value && typeof value.name === "string" ? name : url
        lines.push(`<DT><A HREF="${escapeHtml(url)}">${escapeHtml(title)}</A>`)
        total++
        if (preview.length < 20)
          preview.push([title, url, path.join(" / ")].map(previewCell))
        return true
      }
    }
    skipped++
    return true
  }
  if (!Object.values(roots).every(visit)) return { error: "large" }
  if (!total) return { error: "empty", skipped }
  lines.push("</DL><p>", "")
  return {
    file: new Blob([lines.join("\n")], { type: "text/html;charset=utf-8" }),
    total,
    skipped,
    preview,
  }
}
