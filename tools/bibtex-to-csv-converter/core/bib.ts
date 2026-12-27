import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"
export type Result =
  | { error: "invalid"; line: number }
  | { error: "large" | "empty" | "error" }
  | { total: number; columns: number; preview: string[][]; file: Blob }

function parse(text: string) {
  let i = 0
  function skip() {
    while (i < text.length) {
      if (/\s/.test(text[i]!)) i++
      else if (text[i] === "%") {
        while (i < text.length && !/[\r\n]/.test(text[i]!)) i++
      } else break
    }
  }
  function take(char: string) {
    skip()
    if (text[i] !== char) return false
    i++
    return true
  }
  function requireToken(char: string) {
    if (!take(char)) throw new SyntaxError()
  }
  function token(pattern: RegExp) {
    skip()
    pattern.lastIndex = i
    const match = pattern.exec(text)
    if (!match) throw new SyntaxError()
    i = pattern.lastIndex
    return match[0]
  }
  // Scan iteratively, including quoted values with brace-protected quotes.
  function literal(close: string) {
    const start = i
    let depth = 0
    while (i < text.length) {
      const c = text[i++]
      if (c === "\\") {
        i++
        continue
      }
      if (!depth && c === close) return text.slice(start, i - 1)
      if (c === "{" || (close === ")" && c === "(")) depth++
      if (c === "}" || (close === ")" && c === ")")) {
        if (!depth) throw new SyntaxError()
        depth--
      }
    }
    throw new SyntaxError()
  }
  const bare = /[^\s,{}()="#%]+/y
  function part() {
    if (take("{")) return literal("}")
    if (take('"')) return literal('"')
    return token(bare)
  }
  function value() {
    skip()
    const start = i
    const first = part()
    const firstEnd = i
    let end = i
    while (take("#")) {
      part()
      end = i
    }
    return end === firstEnd ? first : text.slice(start, end)
  }
  const rows: string[][] = []
  const preview: string[][] = []
  const columns = new Map([
    ["citation_key", 0],
    ["entry_type", 1],
  ])
  let entryStart = 0
  try {
    while (i < text.length) {
      skip()
      if (i >= text.length) break
      if (text[i] !== "@") {
        token(/[^@%]+/y)
        continue
      }
      entryStart = i++
      const type = token(/[a-zA-Z][\w-]*/y).toLowerCase()
      const close = token(/[({]/y) === "{" ? "}" : ")"
      if (type === "comment") {
        literal(close)
        continue
      }
      if (type === "string" || type === "preamble") {
        if (type === "string") {
          token(bare)
          requireToken("=")
        }
        value()
        take(",")
        requireToken(close)
        continue
      }
      // BibTeX keys may contain DOI punctuation and URL query parameters.
      const key = token(
        close === "}" ? /[^\s,{}"]+/y : /(?:[^\s,{}"()]|\([^\s,{}"()]*\))+/y
      )
      skip()
      if (text[i] !== close) requireToken(",")
      const row = [key, type]
      while (!take(close)) {
        let name = token(/[\w.:+/?&-]+/y).toLowerCase()
        // Keep source fields distinct from both metadata columns.
        if (
          name === "citation_key" ||
          name === "entry_type" ||
          name.startsWith("field.")
        )
          name = "field." + name
        const column = columns.get(name) ?? columns.size
        if (row[column] !== undefined) throw new SyntaxError()
        columns.set(name, column)
        requireToken("=")
        row[column] = value()
        if (!take(",")) {
          requireToken(close)
          break
        }
      }
      rows.push(row)
      if (rows.length * columns.size > 1000000)
        return { error: "large" } as const
      if (preview.length < 10) {
        const get = (field: string) => row[columns.get(field) ?? -1] ?? ""
        const year =
          get("year") || get("date").match(/^\d{4}(?=$|[-/])/)?.[0] || ""
        preview.push([key, get("title"), get("author"), year].map(clip))
      }
    }
  } catch {
    let line = 1
    for (let j = 0; j < entryStart; j++) {
      if (text[j] === "\n" || (text[j] === "\r" && text[j + 1] !== "\n")) line++
    }
    return { error: "invalid", line } as const
  }
  return { rows, headers: [...columns.keys()], preview }
}

function clip(value: string) {
  return value.length > 512
    ? value.slice(0, 511).replace(/[\uD800-\uDBFF]$/, "") + "…"
    : value
}

export async function convert(file: File): Promise<Result> {
  if (file.size > 10 * 1024 * 1024) return { error: "large" }
  let source: string
  try {
    source = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer()
    )
  } catch {
    return { error: "error" }
  }
  const result = parse(source)
  if (result.error) return result
  const { rows, headers, preview } = result
  if (!rows.length) return { error: "empty" }
  for (const row of rows) {
    row.forEach((value, i) => {
      row[i] = guardCsvDelimiters(value)
    })
    row.length = headers.length
  }
  const csv = writeCsv(
    headers,
    rows,
    /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
  )
  return {
    total: rows.length,
    columns: headers.length,
    preview,
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
