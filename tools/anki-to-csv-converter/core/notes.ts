import { parseFragment, type DefaultTreeAdapterTypes } from "parse5"
import {
  csvPreview,
  guardCsvDelimiters,
  previewCell,
} from "@workspace/record-csv/preview"

export type Request = { file: File | null; html: boolean }
export type Result =
  | { error: "error" | "large" | "empty" }
  | {
      total: number
      fields: number
      protected: boolean
      preview: string[][]
      file: Blob
    }

function text(value: string) {
  if (!/[<&]/.test(value)) return value
  const parts: string[] = []
  function visit(node: DefaultTreeAdapterTypes.ParentNode) {
    for (const child of node.childNodes) {
      if ("value" in child) parts.push(child.value)
      else if ("tagName" in child) {
        const tag = child.tagName
        if (/^(script|style|iframe|noscript|template)$/.test(tag)) continue
        if (tag === "img")
          parts.push(child.attrs.find((a) => a.name === "alt")?.value ?? "")
        const block = /^(div|p|li|tr|h[1-6]|pre|blockquote)$/.test(tag)
        if (block) parts.push("\n")
        visit(child)
        if (block || tag === "br") parts.push("\n")
        if (tag === "td" || tag === "th") parts.push("\t")
      }
    }
  }
  visit(parseFragment(value))
  return parts
    .join("")
    .replace(/\n{3,}/g, "\n\n")
    .trim()
}

export function exportNotes(rows: Iterable<unknown[]>, html: boolean): Result {
  let fields = 0
  const notes: string[][] = []
  for (const [raw, tags] of rows) {
    if (typeof raw !== "string" || typeof tags !== "string")
      return { error: "error" }
    if (raw.length + tags.length > 262144) return { error: "large" }
    const values = raw.split("\x1f")
    fields = Math.max(fields, values.length)
    if (
      fields > 100 ||
      notes.length >= 50000 ||
      fields * (notes.length + 1) > 500000
    )
      return { error: "large" }
    const cells = html ? values : values.map(text)
    cells.push(tags.trim())
    notes.push(cells)
  }
  if (!notes.length) return { error: "empty" }
  const header = Array.from({ length: fields }, (_, i) => "Field " + (i + 1))
  header.push("Tags")
  const preview: string[][] = []
  const chunks: BlobPart[] = ["\uFEFF"]
  let escaped = false
  let batch: string[][] = []
  let characters = 0
  chunks.push(csvPreview([header]).csv, "\r\n")
  for (const row of notes) {
    const tags = row.pop()!
    while (row.length < fields) row.push("")
    row.push(tags)
    batch.push(
      row.map((value) => {
        const safe = guardCsvDelimiters(value)
        characters += safe.length
        if (safe !== value) escaped = true
        return safe
      })
    )
    if (
      batch.length >= 500 ||
      characters >= 1024 * 1024 ||
      row === notes.at(-1)
    ) {
      const { csv, preview: sample, protected: guarded } = csvPreview(batch)
      escaped ||= guarded
      preview.push(
        ...sample.slice(0, 10 - preview.length).map((r) => r.map(previewCell))
      )
      chunks.push(new Blob([csv, "\r\n"]))
      characters = 0
      batch = []
    }
  }
  return {
    total: notes.length,
    protected: escaped,
    fields,
    preview,
    file: new Blob(chunks, { type: "text/csv;charset=utf-8" }),
  }
}
