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
const ignored = new Set(["script", "style", "template", "noscript"])
function label(node: Nodes.Element) {
  const stack = [...node.childNodes].reverse()
  const text: string[] = []
  while (stack.length) {
    const child = stack.pop()!
    if (tree.isTextNode(child)) text.push(child.value)
    else if (tree.isElementNode(child) && !ignored.has(child.tagName)) {
      for (let i = child.childNodes.length - 1; i >= 0; i--)
        stack.push(child.childNodes[i]!)
    }
  }
  return text.join("").trim()
}
// Some spreadsheets infer a semicolon or tab separator even for comma CSVs.
function guard(value: string) {
  return value.replace(
    /(^|[;\t\r\n])(?=[\p{Default_Ignorable_Code_Point}\p{Zs}]*[=+@\-＝＋＠－])/gu,
    "$1'"
  )
}
function added(value: string) {
  const seconds = Number(value)
  if (!/^\d{1,12}$/.test(value) || seconds <= 0 || seconds > 253402300799)
    return ""
  return new Date(seconds * 1000).toISOString().replace(".000Z", "Z")
}
function webAddress(value: string) {
  if (!/^https?:\/\/[^/\s]/i.test(value) || /[\s\p{Cc}\\]/u.test(value))
    return false
  try {
    const u = new URL(value)
    return !u.username && !u.password && !/[,;]/.test(u.hostname)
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
        ignored.has(node.tagName)
      )
        continue
      if (node.tagName === "dl") {
        const path = scope
          ? [scope.path, scope.pending].filter(Boolean).join("/")
          : ""
        if (scope) scope.pending = ""
        if (!visit(node, depth + 1, { path, pending: "" })) return false
      } else if (scope && node.tagName === "h3") {
        // Escape individual names as JSON Pointer tokens before joining the path.
        scope.pending = label(node).replaceAll("~", "~0").replaceAll("/", "~1")
      } else if (scope && node.tagName === "a") {
        const url = attr(node, "href").trim()
        if (!webAddress(url) || guard(url) !== url) {
          skipped++
          continue
        }
        const title = guard(label(node))
        remaining -= url.length + title.length + scope.path.length + 32
        if (remaining < 0) return false
        rows.push([
          url,
          title,
          guard(scope.path),
          added(attr(node, "add_date")),
        ])
      } else if (!visit(node, depth + 1, scope)) return false
    }
    return true
  }
  if (!visit(parse(source), 0)) return large
  if (!rows.length) return { error: "empty" }
  const headers = ["URL", "Title", "Folder", "AddedUTC"]
  const csv = rows.some((row) => row[2].includes("~"))
    ? writeCsv(
        [...headers, "FolderEncoding"],
        rows.map((row) => [...row, row[2].includes("~") ? "JSONPointer" : ""])
      )
    : writeCsv(headers, rows)
  return {
    preview: rows.slice(0, 50),
    total: rows.length,
    skipped,
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
