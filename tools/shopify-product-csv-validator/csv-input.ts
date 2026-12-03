import Papa from "papaparse"

import type { Issue } from "./issues"

function firstStrayQuoteRow(source: string): number | undefined {
  if (!source.includes('"')) return undefined
  // Papa accepts quotes inside an unquoted field. Shopify expects such fields
  // to be quoted and the internal quotes to be doubled.
  const field = /(?:"(?:[^"]|"")*"[ \t]*|[^",\r\n]*)(,|\r\n|[\r\n]|$)/gy
  let row = 1
  while (field.lastIndex < source.length) {
    const match = field.exec(source)
    if (!match) return row
    if (match[1] !== ",") row++
  }
  return undefined
}

export function parseProductCsv(
  source: string
): { records: string[][] } | { issues: Issue[] } {
  const text = source.replace(/^\uFEFF/, "")
  const parsed = Papa.parse<string[]>(text, {
    delimitersToGuess: [",", ";", "\t"],
  })
  if (/^sep=/i.test(text) || parsed.meta.delimiter !== ",") {
    return { issues: [{ row: 1, code: "delimiter" }] }
  }
  const quoteRows = new Set(
    parsed.errors
      .filter((error) => error.type === "Quotes")
      .map(({ row = 0 }) => row + 1)
  )
  if (quoteRows.size) {
    return { issues: Array.from(quoteRows, (row) => ({ row, code: "quote" })) }
  }
  const row = firstStrayQuoteRow(text)
  return row ? { issues: [{ row, code: "quote" }] } : { records: parsed.data }
}
