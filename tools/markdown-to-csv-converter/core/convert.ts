import { Marked, type Token, type Tokens } from "marked"
import { decodeHTMLStrict } from "entities"
import {
  csvPreview,
  type TableRequest,
  type TableResult,
} from "@workspace/record-csv/preview"

// Marked pads short rows to the header width. Bound that expansion before
// allocating a rectangular grid for sparse input.
const oversized = new Error("grid")
const markdown = new Marked({
  tokenizer: {
    table(source) {
      const match = this.rules.block.table.exec(source)
      if (match) {
        const columns = match[2]!
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|").length
        const rows =
          1 + (match[3]!.trimEnd() ? match[3]!.trimEnd().split("\n").length : 0)
        if (columns > 200 || columns * rows > 50000) throw oversized
      }
      return false
    },
  },
})

function plain(tokens: Token[]): string {
  return tokens
    .map((token) => {
      if (token.type === "html")
        return /^<br\s*\/?>$/i.test(token.raw) ? "\n" : ""
      if (token.type === "br") return "\n"
      if ("tokens" in token && token.tokens) return plain(token.tokens)
      if (token.type === "text") return decodeHTMLStrict(token.text)
      return "text" in token ? token.text : ""
    })
    .join("")
}

export function convert({ source, index }: TableRequest): TableResult {
  const tables: Tokens.Table[] = []
  try {
    markdown.walkTokens(
      markdown.lexer(source.replace(/^\uFEFF/, "")),
      (token) => {
        if (token.type === "table") tables.push(token as Tokens.Table)
      }
    )
  } catch (error) {
    if (error === oversized) return { labels: [], error: "grid" }
    throw error
  }
  if (tables.length > 50) return { labels: [], error: "large" }
  const labels = tables.map((t) =>
    t.header
      .map((cell) => plain(cell.tokens))
      .join(" · ")
      .slice(0, 80)
  )
  const table = tables[index] ?? tables[0]
  if (!table) return { labels, error: "none" }
  const records = [table.header, ...table.rows].map((row) =>
    row.map((cell) => plain(cell.tokens))
  )
  return { labels, data: csvPreview(records) }
}
