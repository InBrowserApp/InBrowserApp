import { writeCsv } from "@workspace/record-csv"
import { guardCsvDelimiters } from "@workspace/record-csv/preview"
export type Result =
  | { error: "invalid" | "large" | "empty" | "error" }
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
  function part() {
    if (take("{")) return literal("}")
    if (take('"')) return literal('"')
    return token(/[^\s,{}()="#%]+/y)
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
  const rows: Map<string, string>[] = []
  const names = new Set(["citation_key", "entry_type"])
  while (i < text.length) {
    skip()
    if (i >= text.length) break
    if (text[i] !== "@") {
      token(/[^@%]+/y)
      continue
    }
    i++
    const type = token(/[a-zA-Z][\w-]*/y).toLowerCase()
    const close = take("{") ? "}" : ")"
    if (close === ")") requireToken("(")
    if (["string", "preamble", "comment"].includes(type)) {
      literal(close)
      continue
    }
    const key = token(/[^\s,{}()="]+/y)
    requireToken(",")
    const fields = new Map([
      ["citation_key", key],
      ["entry_type", type],
    ])
    while (!take(close)) {
      let name = token(/[a-zA-Z_][\w.:-]*/y).toLowerCase()
      if (
        name === "citation_key" ||
        name === "entry_type" ||
        name.startsWith("field.")
      ) {
        name = "field." + name
      }
      if (fields.has(name)) throw new SyntaxError()
      requireToken("=")
      fields.set(name, value())
      names.add(name)
      if (!take(",")) {
        requireToken(close)
        break
      }
    }
    rows.push(fields)
    if (rows.length * names.size > 1000000) return { error: "large" } as const
  }
  return { rows, headers: [...names] }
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
  let result
  try {
    result = parse(source)
  } catch {
    return { error: "invalid" }
  }
  if (result.error) return result
  const { rows, headers } = result
  if (!rows.length) return { error: "empty" }
  const csv = writeCsv(
    headers,
    rows.map((row) => headers.map((k) => guardCsvDelimiters(row.get(k) ?? ""))),
    /^[\s\p{Default_Ignorable_Code_Point}]*[=+@\-＝＋＠－]/u
  )
  return {
    total: rows.length,
    columns: headers.length,
    preview: rows
      .slice(0, 10)
      .map((row) =>
        ["citation_key", "title", "author", "year"].map((key) =>
          clip(row.get(key) ?? "")
        )
      ),
    file: new Blob(["\ufeff", csv], { type: "text/csv;charset=utf-8" }),
  }
}
