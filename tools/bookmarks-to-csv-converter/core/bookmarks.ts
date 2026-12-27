import {
  parse,
  defaultTreeAdapter as tree,
  html,
  type DefaultTreeAdapterTypes as Nodes,
} from "parse5"
import { writeCsv } from "@workspace/record-csv"

type Row = [url: string, title: string, folder: string, added: string]
type Failure = { error: "empty" | "large" | "error" }
export type Result =
  | Failure
  | { preview: Row[]; total: number; skipped: number; file: Blob }
type Scope = { path: string; pending: string }
const large = { error: "large" } as const

function attr(node: Nodes.Element, name: string) {
  return node.attrs.find((a) => a.name === name)?.value ?? ""
}
function label(node: Nodes.Element): string {
  return node.childNodes
    .map((n) =>
      tree.isTextNode(n)
        ? n.value
        : tree.isElementNode(n) &&
            !["script", "style", "template"].includes(n.tagName)
          ? label(n)
          : ""
    )
    .join("")
}
function added(value: string) {
  if (
    !/^\d{1,12}$/.test(value) ||
    Number(value) <= 0 ||
    Number(value) > 253402300799
  )
    return ""
  return new Date(Number(value) * 1000).toISOString().replace(".000Z", "Z")
}
function webAddress(value: string) {
  if (!/^https?:\/\/[^/\s]/i.test(value) || /[\p{Cc}\\]/u.test(value))
    return false
  try {
    const u = new URL(value)
    return !u.username && !u.password
  } catch {
    return false
  }
}

export async function convert(file: File): Promise<Result> {
  if (file.size > 20 * 1024 * 1024) return large
  let source: string
  try {
    source = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return { error: "error" }
  }
  const rows: Row[] = []
  let skipped = 0
  // Repeating a long folder path for every bookmark can dwarf the original export.
  let remaining = 32 * 1024 * 1024
  function visit(
    parent: Nodes.ParentNode,
    depth: number,
    scope?: Scope
  ): boolean {
    if (depth > 128) return false
    for (const node of parent.childNodes) {
      if (
        !tree.isElementNode(node) ||
        node.namespaceURI !== html.NS.HTML ||
        ["script", "style", "template", "noscript"].includes(node.tagName)
      )
        continue
      if (node.tagName === "dl") {
        const path = scope
          ? [scope.path, scope.pending].filter(Boolean).join("/")
          : ""
        if (scope) scope.pending = ""
        if (!visit(node, depth + 1, { path, pending: "" })) return false
      } else if (scope && node.tagName === "h3") {
        scope.pending = label(node).trim()
      } else if (scope && node.tagName === "a") {
        const url = attr(node, "href").trim()
        if (!webAddress(url)) {
          skipped++
          continue
        }
        const title = label(node).trim()
        remaining -= url.length + title.length + scope.path.length + 32
        if (remaining < 0) return false
        rows.push([url, title, scope.path, added(attr(node, "add_date"))])
      } else if (!visit(node, depth + 1, scope)) return false
    }
    return true
  }
  if (!visit(parse(source), 0)) return large
  if (!rows.length) return { error: "empty" }
  const csv = writeCsv(
    ["URL", "Title", "Folder", "AddedUTC"],
    rows,
    /^[\s\p{Cc}]*[=+@\-＝＋＠－]/u
  )
  return {
    preview: rows.slice(0, 50),
    total: rows.length,
    skipped,
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
