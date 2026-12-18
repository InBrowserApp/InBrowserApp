import { parse, type DefaultTreeAdapterTypes } from "parse5"
import Papa from "papaparse"

type Element = DefaultTreeAdapterTypes.Element
type Parent = DefaultTreeAdapterTypes.ParentNode
export type Request = { source: string; index: number }
export type Result = {
  labels: string[]
  error?: "large" | "none" | "emptyTable" | "grid" | "overlap"
  data?: {
    csv: string
    preview: string[][]
    rows: number
    columns: number
    protected: boolean
  }
}
function attr(el: Element, key: string) {
  return el.attrs.find((a) => a.name === key)?.value
}
function visible(node: DefaultTreeAdapterTypes.ChildNode): node is Element {
  return (
    "tagName" in node &&
    attr(node, "hidden") === undefined &&
    !/^(script|style|template|noscript|iframe|svg|object|canvas|audio|video|select|textarea)$/.test(
      node.tagName
    )
  )
}

function children(parent: Element, tag: string) {
  return parent.childNodes.filter(visible).filter((c) => c.tagName === tag)
}

function text(node: Element) {
  const parts = [""]
  function visit(parent: Parent) {
    for (const child of parent.childNodes) {
      if ("value" in child) parts[parts.length - 1] += child.value
      else if (visible(child)) {
        if (child.tagName === "br") parts.push("")
        else {
          const block =
            /^(address|article|aside|blockquote|details|dialog|div|dl|dt|dd|fieldset|figure|figcaption|footer|form|h[1-6]|header|hr|li|main|nav|ol|p|pre|section|summary|table|ul)$/.test(
              child.tagName
            )
          if (block) parts[parts.length - 1] += " "
          if (child.tagName !== "table") visit(child)
          if (block) parts[parts.length - 1] += " "
        }
      }
    }
  }
  visit(node)
  return parts
    .map((s) => s.replace(/\s+/gu, " ").trim())
    .join("\n")
    .trim()
}

export function convert({ source, index }: Request): Result {
  const tables: Element[] = []
  function collect(parent: Parent) {
    for (const child of parent.childNodes) {
      if (!visible(child)) continue
      if (child.tagName === "table") tables.push(child)
      collect(child)
    }
  }
  collect(parse(source))
  if (tables.length > 50) return { labels: [], error: "large" }
  const labels = tables.map((t) => {
    const caption = children(t, "caption")[0]
    return (caption ? text(caption) : (attr(t, "id") ?? "")).slice(0, 80)
  })
  const table = tables[index] ?? tables[0]
  if (!table) return { labels, error: "none" }
  const rows: string[][] = []
  let columns = 0
  let escaped = false
  // Row spans are confined to the current row group, including rowspan="0".
  for (const tag of ["thead", "tbody", "tfoot"]) {
    for (const group of children(table, tag)) {
      const sourceRows = children(group, "tr")
      const start = rows.length
      const end = start + sourceRows.length
      for (const _ of sourceRows) rows.push([])
      for (const [i, tr] of sourceRows.entries()) {
        const r = start + i
        let c = 0
        for (const cell of tr.childNodes.filter(visible)) {
          if (cell.tagName !== "td" && cell.tagName !== "th") continue
          while (rows[r]![c] !== undefined) c++
          const width = Math.max(
            1,
            parseInt(attr(cell, "colspan") ?? "", 10) || 1
          )
          const span = parseInt(attr(cell, "rowspan") ?? "", 10)
          const height =
            span === 0 ? end - r : Math.min(end - r, Math.max(1, span || 1))
          columns = Math.max(columns, c + width)
          if (columns > 200 || end * columns > 50000)
            return { labels, error: "grid" }
          for (let y = r; y < r + height; y++) {
            for (let x = c; x < c + width; x++) {
              if (rows[y]![x] !== undefined) return { labels, error: "overlap" }
              rows[y]![x] = ""
            }
          }
          let value = text(cell)
          if (
            /^[\p{Default_Ignorable_Code_Point}\s]*[=+@\-＝＋＠－]/u.test(
              value
            ) &&
            !/^-[0-9]+(?:[.,][0-9]+)?$/.test(value)
          ) {
            escaped = true
            value = "'" + value
          }
          rows[r]![c] = value
          c += width
        }
      }
    }
  }
  if (!columns) return { labels, error: "emptyTable" }
  if (rows.length * columns > 50000) return { labels, error: "grid" }
  const records = rows.map((row) =>
    Array.from({ length: columns }, (_, i) => row[i] ?? "")
  )
  return {
    labels,
    data: {
      csv: Papa.unparse(records, { quotes: true }),
      preview: records.slice(0, 10),
      rows: rows.length,
      columns,
      protected: escaped,
    },
  }
}
