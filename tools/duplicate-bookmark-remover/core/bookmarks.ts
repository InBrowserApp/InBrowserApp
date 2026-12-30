import {
  parse,
  defaultTreeAdapter as tree,
  html,
  type DefaultTreeAdapterTypes as Nodes,
} from "parse5"
export type Input = {
  file: File
  scope: "folder" | "all"
  keep: "first" | "last"
}
type Link = {
  url: string
  title: string
  path: string
  date: string
  key: string
}
type Preview = Pick<Link, "title" | "path">
type Pair = { url: string; kept: Preview; removed: Preview }
function previewLink({ title, path }: Link): Preview {
  return { title: title.slice(0, 512), path }
}
export type Result =
  | { error: "large" | "error" | "empty" }
  | {
      total: number
      skipped: number
      remaining: number
      preview: Pair[]
      file: Blob
    }
const large = { error: "large" } as const
type Folder = { path: string; id: number; pending?: Nodes.Element }
const ignored = new Set(["style", "script", "template", "noscript"])
function attr(node: Nodes.Element, key: string) {
  return node.attrs.find((a) => a.name === key)?.value ?? ""
}
function label(node: Nodes.Element) {
  const stack = [...node.childNodes].reverse()
  const parts: string[] = []
  while (stack.length) {
    const child = stack.pop()!
    if (tree.isTextNode(child)) parts.push(child.value)
    else if (tree.isElementNode(child) && !ignored.has(child.tagName)) {
      for (let i = child.childNodes.length - 1; i >= 0; i--)
        stack.push(child.childNodes[i]!)
    }
  }
  return parts
    .join("")
    .replace(/[\r\n]+/g, " ")
    .trim()
}
function added(node: Nodes.Element) {
  const raw = attr(node, "add_date")
  return /^\d{1,12}$/.test(raw) &&
    Number(raw) > 0 &&
    Number(raw) <= 253402300799
    ? ' ADD_DATE="' + raw + '"'
    : ""
}
function escape(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}
function web(url: string) {
  if (!/^https?:\/\/[^/\s]/i.test(url) || /[\s\p{Cc}\\]/u.test(url))
    return false
  try {
    const parsed = new URL(url)
    return !parsed.username && !parsed.password
  } catch {
    return false
  }
}
export async function convert({ file, scope, keep }: Input): Promise<Result> {
  if (file.size > 20 * 1024 * 1024) return large
  let source: string
  try {
    source = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return { error: "error" }
  }
  // A typical bookmark has three tags. Bound dense inputs before allocating a tree.
  let tags = 0
  for (let i = source.indexOf("<"); i !== -1; i = source.indexOf("<", i + 1)) {
    if (++tags > 150_000) return large
  }
  const parts: (string | Link)[] = []
  const winners = new Map<string, Link>()
  let total = 0,
    skipped = 0,
    serial = 0
  function visit(
    parent: Nodes.ParentNode,
    depth: number,
    folder?: Folder,
    description = false
  ): boolean {
    if (depth > 128) return false
    for (const node of parent.childNodes) {
      if (
        !tree.isElementNode(node) ||
        node.namespaceURI !== html.NS.HTML ||
        ignored.has(node.tagName)
      )
        continue
      if (node.tagName === "dl") {
        const header = folder?.pending
        if (!header) {
          if (!visit(node, depth + 1, folder ?? { path: "", id: 0 }))
            return false
          continue
        }
        const title = label(header)
        folder.pending = undefined
        parts.push(
          "<DT><H3" + added(header) + ">" + escape(title) + "</H3>",
          "<DL><p>"
        )
        const path = [folder.path, title]
          .filter(Boolean)
          .join(" / ")
          .slice(0, 512)
        if (!visit(node, depth + 1, { path, id: ++serial })) return false
        parts.push("</DL><p>")
      } else if (!description && folder && node.tagName === "h3") {
        folder.pending = node
      } else if (!description && folder && node.tagName === "a") {
        const url = attr(node, "href").trim()
        if (!web(url)) {
          skipped++
          continue
        }
        // Separate identically named folders by identity, not their displayed path.
        const key = scope === "all" ? url : folder.id + ":" + url
        const entry = {
          key,
          url,
          title: label(node),
          date: added(node),
          path: folder.path,
        }
        if (keep === "last" || !winners.has(key)) winners.set(key, entry)
        parts.push(entry)
        total++
      } else if (
        !visit(node, depth + 1, folder, description || node.tagName === "dd")
      )
        return false
    }
    return true
  }
  if (!visit(parse(source), 0)) return large
  if (!total) return { error: "empty" }
  const preview: Pair[] = []
  const lines = [
    "<!DOCTYPE NETSCAPE-Bookmark-file-1>",
    '<META HTTP-EQUIV="Content-Type" CONTENT="text/html; charset=UTF-8">',
    "<TITLE>Bookmarks</TITLE>",
    "<H1>Bookmarks</H1>",
    "<DL><p>",
  ]
  for (const part of parts) {
    if (typeof part === "string") lines.push(part)
    else {
      const kept = winners.get(part.key)!
      if (kept === part)
        lines.push(
          '<DT><A HREF="' +
            escape(part.url) +
            '"' +
            part.date +
            ">" +
            escape(part.title) +
            "</A>"
        )
      else if (preview.length < 50)
        preview.push({
          url: kept.url.slice(0, 512),
          kept: previewLink(kept),
          removed: previewLink(part),
        })
    }
  }
  lines.push("</DL><p>")
  return {
    total,
    remaining: winners.size,
    skipped,
    preview,
    file: new Blob([lines.join("\n")], { type: "text/html;charset=utf-8" }),
  }
}
