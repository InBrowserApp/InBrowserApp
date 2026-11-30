import { format } from "jsonc-parser"

type LineError = { kind: "blank" | "bom" } | { kind: "syntax"; message: string }

export type JsonLine = {
  number: number
  raw: string
  error: LineError | null
}

function validateLine(raw: string): LineError | null {
  if (/^[\t\r ]*$/.test(raw)) return { kind: "blank" }
  if (raw.startsWith("\uFEFF")) return { kind: "bom" }

  try {
    JSON.parse(raw)
    return null
  } catch (error) {
    // The parser sees an isolated record. The viewer supplies the source line.
    const message = (error as SyntaxError).message.replace(
      /(?: \(line \d+ column \d+\)| at line \d+ column \d+ of the JSON data)$/,
      ""
    )
    return { kind: "syntax", message }
  }
}

export type ParsedJsonLines = { lines: JsonLine[]; invalid: JsonLine[] }

export function parseJsonLines(text: string): ParsedJsonLines {
  const sourceLines = text.split(/\r?\n/)
  // The empty entry after the final terminator is not a record.
  if (sourceLines.at(-1) === "") sourceLines.pop()

  const lines: JsonLine[] = []
  const invalid: JsonLine[] = []
  for (const [index, raw] of sourceLines.entries()) {
    const line = { number: index + 1, raw, error: validateLine(raw) }
    lines.push(line)
    if (line.error) invalid.push(line)
  }

  return { lines, invalid }
}

export function searchJsonLines(lines: JsonLine[], query: string) {
  const needle = query.trim().toLowerCase()
  return needle
    ? lines.filter(({ raw }) => raw.toLowerCase().includes(needle))
    : lines
}

export function formatJsonLine(raw: string) {
  // Format tokens without losing exact numbers or duplicate keys. Build the
  // output in one pass so opening a large record stays responsive.
  const edits = format(raw, undefined, { tabSize: 2, insertSpaces: true })
  const parts: string[] = []
  let cursor = 0
  for (const { offset, length, content } of edits) {
    parts.push(raw.slice(cursor, offset), content)
    cursor = offset + length
  }
  parts.push(raw.slice(cursor))
  return parts.join("")
}
