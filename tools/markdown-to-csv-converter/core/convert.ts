import { lexer, Tokenizer, walkTokens, type Token, type Tokens } from "marked"
import { decodeHTMLStrict } from "entities"
import {
  csvPreview,
  type TableRequest,
  type TableResult,
} from "@workspace/record-csv/preview"

// Marked pads short rows to the header width. Bound that expansion before
// allocating a rectangular grid for sparse input.
const oversized = new Error("grid")
class TableTokenizer extends Tokenizer {
  private remaining = 50000

  override table(source: string) {
    const match = this.rules.block.table.exec(source)
    if (!match || !this.rules.other.tableDelimiter.test(match[2]!)) return
    const columns = match[2]!
      .replace(this.rules.other.tableAlignChars, "")
      .split("|").length
    const body = match[3]?.trimEnd()
    const cells = columns * (1 + (body ? body.split("\n").length : 0))
    if (columns > 200 || cells > this.remaining) throw oversized
    const table = super.table(source)
    if (table) this.remaining -= cells
    return table
  }
}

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
    walkTokens(
      lexer(source.replace(/^\uFEFF/, ""), {
        gfm: true,
        tokenizer: new TableTokenizer(),
      }),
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
