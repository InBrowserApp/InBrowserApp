import { dump } from "js-yaml"

export const maxBytes = 256 * 1024
const maxLines = 10_000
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
  const lines = text.split("\n", maxLines + 2)
  if (lines.at(-1) === "") lines.pop()
  if (lines.length > maxLines) return { error: "limit" } as const
  const value = mode === "list" ? lines.filter((line) => line.trim()) : text
  // Parsers disagree on explicit indentation for a root block scalar.
  const forceQuotes =
    mode === "list" || !text.includes("\n") || /^\n* /.test(text)
  return { yaml: dump(value, { lineWidth: -1, forceQuotes }) }
}
