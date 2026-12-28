import { dump } from "js-yaml"

export const maxBytes = 256 * 1024
export type Mode = "list" | "block"

export function convert(source: string, mode: Mode) {
  if (
    source.length > maxBytes ||
    new TextEncoder().encode(source).length > maxBytes
  )
    return { error: "limit" } as const
  if (source.includes("\0") || /[\uD800-\uDFFF]/u.test(source))
    return { error: "readError" } as const
  if (!source) return { yaml: "" }
  const text = source.replace(/\r\n?/g, "\n")
  const lines = text.split("\n", 10002)
  if (lines.length > 10001 || (lines.length === 10001 && lines[10000]))
    return { error: "limit" } as const
  const value = mode === "list" ? lines.filter((line) => line.trim()) : text
  // Parsers disagree on explicit indentation for a root block scalar.
  const forceQuotes = mode === "block" && /^\n* /.test(text)
  return { yaml: dump(value, { lineWidth: -1, forceQuotes }) }
}
