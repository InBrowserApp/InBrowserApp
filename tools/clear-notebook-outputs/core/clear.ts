import { createScanner, visit } from "jsonc-parser"
import type { Reply } from "../types"

function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value)
}
function integer(value: unknown) {
  return typeof value === "number" && Number.isInteger(value) && value >= 0
}
function validCell(cell: unknown) {
  if (!object(cell) || !object(cell.metadata)) return false
  const { source, cell_type, outputs, execution_count } = cell
  if (
    typeof source !== "string" &&
    !(Array.isArray(source) && source.every((line) => typeof line === "string"))
  )
    return false
  if (cell_type !== "code")
    return cell_type === "markdown" || cell_type === "raw"
  return (
    Array.isArray(outputs) &&
    (execution_count === null || integer(execution_count))
  )
}

// A small file can expand into millions of objects before cell validation.
function tooComplex(text: string) {
  const scanner = createScanner(text, true)
  let depth = 0
  let tokens = 0
  while (scanner.getPosition() < text.length) {
    scanner.scan()
    const char = text[scanner.getTokenOffset()]
    if (char === "[" || char === "{") depth++
    if (char === "]" || char === "}") depth--
    if (depth > 128 || ++tokens > 1_000_000) return true
  }
  return false
}

export async function clearNotebook(file: File): Promise<Reply> {
  if (file.size > 64 * 1024 ** 2) return "limit"
  const text = new TextDecoder("utf-8", { fatal: true }).decode(
    await file.arrayBuffer()
  )
  if (tooComplex(text)) return "limit"
  const doc: unknown = JSON.parse(text)
  if (
    !object(doc) ||
    doc.nbformat !== 4 ||
    !integer(doc.nbformat_minor) ||
    !object(doc.metadata) ||
    !Array.isArray(doc.cells)
  )
    return "failed"
  const { cells, metadata } = doc
  if (cells.length >= 100_000) return "limit"
  const widgets =
    Object.hasOwn(metadata, "widgets") && metadata.widgets !== null
  if ((widgets && !object(metadata.widgets)) || !cells.every(validCell))
    return "failed"

  // Edit the original spans so unrelated numbers, whitespace and escapes survive exactly.
  let outputs = 0,
    counts = 0,
    cursor = 0
  const pieces: string[] = []
  function replace(start: number, end: number, value: string) {
    pieces.push(text.slice(cursor, start), value)
    cursor = end
  }
  let widgetStart: number | undefined
  let outputStart: number | undefined
  const scopes: (Set<string> | null)[] = []
  visit(text, {
    onObjectBegin() {
      scopes.push(new Set())
    },
    onArrayBegin(start, _length, _line, _column, path) {
      scopes.push(null)
      if (scopes.length !== 4) return
      const [root, index, key] = path()
      if (root !== "cells" || typeof index !== "number" || key !== "outputs")
        return
      const cell = cells[index]
      if (cell.cell_type === "code" && cell.outputs.length) {
        outputs += cell.outputs.length
        outputStart = start
      }
    },
    onObjectProperty(key, start, _length, _line, _column, path) {
      const keys = scopes.at(-1)!
      if (keys.has(key)) throw Error("Duplicate key")
      keys.add(key)
      if (
        widgets &&
        key === "widgets" &&
        scopes.length === 2 &&
        path()[0] === "metadata"
      )
        widgetStart = start
    },
    onArrayEnd(offset) {
      if (scopes.length === 4 && outputStart !== undefined) {
        replace(outputStart, offset + 1, "[]")
        outputStart = undefined
      }
      scopes.pop()
    },
    onLiteralValue(value, start, length, _line, _column, path) {
      if (scopes.length !== 3 || typeof value !== "number") return
      const [root, index, key] = path()
      if (
        root === "cells" &&
        typeof index === "number" &&
        key === "execution_count" &&
        cells[index].cell_type === "code"
      ) {
        replace(start, start + length, "null")
        counts++
      }
    },
    onObjectEnd(offset) {
      if (scopes.length === 3 && widgetStart !== undefined) {
        // Drop one adjacent comma whether widgets is first, last or the only property.
        let end = offset + 1
        while (/\s/.test(text.charAt(end))) end++
        if (text[end] === ",") replace(widgetStart, end + 1, "")
        else {
          const start = text.lastIndexOf(",", widgetStart)
          replace(scopes[1]!.size > 1 ? start : widgetStart, offset + 1, "")
        }
        widgetStart = undefined
      }
      scopes.pop()
    },
  })
  if (!cursor) return "empty"
  pieces.push(text.slice(cursor))
  return {
    blob: new Blob([pieces.join("")], { type: "application/x-ipynb+json" }),
    outputs,
    counts,
    widgets,
  }
}
