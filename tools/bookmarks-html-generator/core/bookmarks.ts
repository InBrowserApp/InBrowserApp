import { parseCsv } from "@workspace/record-csv/table"

export const limit = 1024 * 1024
type Bookmark = { url: string; title: string; path: string[] }

function webAddress(text: string) {
  if (!/^https?:\/\/[^/\s]/i.test(text) || /[\s\p{Cc}\\]/u.test(text))
    return null
  try {
    const url = new URL(text)
    if (url.username || url.password || url.hostname.includes(",")) return null
    return url.href
  } catch {
    return null
  }
}

function records(text: string) {
  const first = text.split("\n", 1)[0]!
  if (
    /^https?:\/\//i.test(first) ||
    (!/[,;\t]/.test(first) && !/^"?url"?$/i.test(first))
  ) {
    return {
      header: ["url"],
      rows: text.split("\n").map((line) => [line]),
      offset: 1,
    }
  }
  const delimiter = first.includes("\t")
    ? "\t"
    : first.includes(";") && !first.includes(",")
      ? ";"
      : ","
  const [head, ...rows] = parseCsv(text, "", "utf-8", delimiter).rows
  const header = head!.map((cell) => cell.trim().toLowerCase())
  if (!header.includes("url") || new Set(header).size !== header.length)
    throw new Error("header")
  return { header, rows, offset: 2 }
}

export function parse(source: string) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  const text = source.replace(/\r\n?/g, "\n").trim()
  if (!text) return null
  let table
  try {
    table = records(text)
  } catch {
    return { error: "format" } as const
  }
  const { header, rows, offset } = table
  if (rows.length > 10000) return { error: "large" } as const
  const urlColumn = header.indexOf("url")
  const titleColumn = header.indexOf("title")
  const folderColumn = header.indexOf("folder")
  const items: Bookmark[] = []
  const skipped: number[] = []
  for (const [index, row] of rows.entries()) {
    if (row.every((cell) => !cell.trim())) continue
    const url = webAddress(row[urlColumn]?.trim() ?? "")
    const path = (row[folderColumn] ?? "").split("/").map(label).filter(Boolean)
    if (!url || path.length > 20 || row.length > header.length) {
      skipped.push(index + offset)
      continue
    }
    items.push({ url, title: label(row[titleColumn] ?? "") || url, path })
  }
  if (!items.length && !skipped.length) return { error: "format" } as const
  return { items, skipped }
}

function label(text: string) {
  return text.replace(/\p{Cc}+/gu, " ").trim()
}
function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

type Folder = { children: Map<string, Folder>; entries: (Bookmark | string)[] }
function folder(): Folder {
  return { children: new Map(), entries: [] }
}
export function bookmarksHtml(items: Bookmark[]) {
  const root = folder()
  for (const item of items) {
    let parent = root
    for (const name of item.path) {
      if (!parent.children.has(name)) {
        parent.children.set(name, folder())
        parent.entries.push(name)
      }
      parent = parent.children.get(name)!
    }
    parent.entries.push(item)
  }
  const lines = [
    "<!DOCTYPE NETSCAPE-Bookmark-file-1>",
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    "<TITLE>Bookmarks</TITLE>",
    "<H1>Bookmarks</H1>",
  ]
  function write(parent: Folder, indent: string) {
    lines.push(indent + "<DL><p>")
    for (const entry of parent.entries) {
      const prefix = indent + "    <DT>"
      if (typeof entry === "string") {
        lines.push(prefix + "<H3>" + escapeHtml(entry) + "</H3>")
        write(parent.children.get(entry)!, indent + "    ")
      } else {
        lines.push(
          prefix +
            '<A HREF="' +
            escapeHtml(entry.url) +
            '">' +
            escapeHtml(entry.title) +
            "</A>"
        )
      }
    }
    lines.push(indent + "</DL><p>")
  }
  write(root, "")
  return lines.join("\n") + "\n"
}
