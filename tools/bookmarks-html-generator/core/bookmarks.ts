import { parseCsv } from "@workspace/record-csv/table"

export const limit = 1024 * 1024
type Bookmark = { url: string; title: string; path: string[] }

function webAddress(text: string) {
  if (!/^https?:\/\/[^/\s]/i.test(text) || /[\s\p{Cc}\\]/u.test(text))
    return null
  try {
    const url = new URL(text)
    if (url.username || url.password || /[,;]/.test(url.hostname)) return null
    return url.href
  } catch {
    return null
  }
}

function records(text: string) {
  const lines = text.split("\n")
  while (lines.at(-1) === "") lines.pop()
  const start = lines.findIndex((line) => line.trim())
  const first = lines[start]!
  const separators = new Set(first.match(/[,;\t]/g))
  if (
    !separators.has("\t") &&
    (/^https?:\/\//i.test(first.trimStart()) ||
      (!separators.size && !/^"?url"?$/i.test(first.trim())))
  ) {
    return {
      header: ["url"],
      rows: lines.slice(start).map((line) => [line]),
      offset: start + 1,
    }
  }
  // In a single URL column, commas and semicolons belong to the address.
  // Let the shared reader disambiguate punctuation in quoted headers.
  const [only] = separators
  const delimiter = separators.size > 1 ? undefined : (only ?? "\t")
  const {
    rows: [head, ...rows],
    format,
  } = parseCsv(lines.slice(start).join("\n"), "", "utf-8", delimiter)
  const header = head!.map((cell) => cell.trim().toLowerCase())
  if (!header.includes("url") || new Set(header).size !== header.length)
    throw new Error("header")
  return { header, rows, offset: start + (format.directive ? 3 : 2) }
}

export function parse(source: string) {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" } as const
  const text = source.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n")
  if (!text.trim()) return null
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
  const encodingColumn = header.indexOf("folderencoding")
  const items: Bookmark[] = []
  const skipped: number[] = []
  for (const [index, row] of rows.entries()) {
    if (row.every((cell) => !cell.trim())) continue
    const url = webAddress(row[urlColumn]?.trim() ?? "")
    let path = (row[folderColumn] ?? "").split("/").map(label).filter(Boolean)
    // Only decode rows explicitly marked by the bookmarks CSV exporter.
    if (row[encodingColumn] === "JSONPointer") {
      path = path.map((part) =>
        part.replaceAll("~1", "/").replaceAll("~0", "~")
      )
    }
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

type Folder = {
  name: string
  children: Map<string, Folder>
  entries: (Bookmark | Folder)[]
}
function folder(name = ""): Folder {
  return { name, children: new Map(), entries: [] }
}
export function bookmarksHtml(items: Bookmark[]) {
  const root = folder()
  for (const item of items) {
    let parent = root
    for (const name of item.path) {
      let child = parent.children.get(name)
      if (!child) {
        child = folder(name)
        parent.children.set(name, child)
        parent.entries.push(child)
      }
      parent = child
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
      if ("children" in entry) {
        lines.push(prefix + "<H3>" + escapeHtml(entry.name) + "</H3>")
        write(entry, indent + "    ")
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
