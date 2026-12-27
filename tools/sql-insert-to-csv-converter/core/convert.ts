import { guardCsvDelimiters } from "@workspace/record-csv/preview"
import { serializeCsvRow } from "@workspace/record-csv/table"
import { maxBytes, tooLarge } from "./limits"

const maxCells = 500_000

export type Request = {
  source: string | File
  nulls: boolean
  protect: boolean
}
export type Result =
  | {
      kind: "success"
      text: string
      rows: number
      columns: number
      warning: boolean
    }
  | { kind: "syntax" | "mismatch"; line: number }
  | { kind: "limit" | "noData" | "invalid" | "error" }

export async function convert({
  source,
  nulls,
  protect,
}: Request): Promise<Result> {
  let sql: string
  if (typeof source === "string") {
    if (tooLarge(source)) return { kind: "limit" }
    sql = source
  } else {
    if (source.size > maxBytes) return { kind: "limit" }
    const bytes = await source.arrayBuffer()
    try {
      sql = new TextDecoder("utf-8", { fatal: true }).decode(bytes)
    } catch {
      return { kind: "invalid" }
    }
  }
  if (sql.includes("\0")) return { kind: "invalid" }

  let pos = 0
  // Sticky patterns consume only the next token. Unsupported SQL must never be skipped.
  function take(pattern: RegExp) {
    pattern.lastIndex = pos
    const match = pattern.exec(sql)
    if (!match) return
    pos = pattern.lastIndex
    skip()
    return match[0]
  }
  function skip() {
    const trivia = /(?:\s|--[^\r\n]*)*/y
    trivia.lastIndex = pos
    trivia.exec(sql)
    pos = trivia.lastIndex
  }
  function problem(kind: "syntax" | "mismatch" = "syntax", at = pos): Result {
    let line = 1
    for (let i = 0; i < at; i++) {
      if (sql[i] === "\n" || (sql[i] === "\r" && sql[i + 1] !== "\n")) line++
    }
    return { kind, line }
  }
  function identifier() {
    return take(/[a-z_][a-z0-9_$]*|"(?:""|[^"])+"|`(?:``|[^`])+`/iy)
  }
  let warning = false
  function safe(text: string) {
    const guarded = guardCsvDelimiters(text)
    const prefix =
      /^[\p{Default_Ignorable_Code_Point}\s]*[=+\-@＝＋－＠]/u.test(text)
    if (!prefix && guarded === text) return text
    warning = true
    if (!protect) return text
    return prefix ? "'" + guarded : guarded
  }
  function literal() {
    const number = take(
      /[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|true\b|false\b/iy
    )
    if (number) return number
    if (take(/null\b/iy)) return nulls ? "NULL" : ""
    const quoted = take(/'(?:''|[^'])*'/y)
    if (quoted) return safe(quoted.slice(1, -1).replaceAll("''", "'"))
    const escaped = take(/e'(?:''|\\[\\']|[^'\\])*'/iy)
    if (escaped)
      return safe(
        escaped.slice(2, -1).replace(/''|\\([\\'])/g, (token) => token[1]!)
      )
    return undefined
  }

  let signature: string | undefined
  let columns = 0,
    rows = 0
  const records: string[] = []
  skip()
  while (pos < sql.length) {
    const statement = pos
    if (!take(/insert\b/iy) || !take(/into\b/iy)) return problem()
    const table = identifier()
    if (!table) return problem()
    const target = [table]
    if (take(/\./y)) {
      const name = identifier()
      if (!name) return problem()
      target.push(name)
    }
    const names: string[] = []
    if (take(/\(/y)) {
      do {
        const name = identifier()
        if (!name) return problem()
        names.push(name)
        if (names.length > maxCells) return { kind: "limit" }
      } while (take(/,/y))
      if (!take(/\)/y)) return problem()
    }
    if (!take(/values\b/iy)) return problem()
    const current = JSON.stringify([target, names])
    if (!signature) {
      signature = current
      columns = names.length
      if (columns) {
        const headers = names
          .map((name) =>
            name.startsWith('"') || name.startsWith("`")
              ? name.slice(1, -1).replaceAll(name[0]!.repeat(2), name[0]!)
              : name
          )
          .map(safe)
        if (new Set(headers).size !== columns)
          return problem("mismatch", statement)
        records.push(serializeCsvRow(headers, ","))
      }
    } else if (signature !== current) return problem("mismatch", statement)

    do {
      const start = pos
      if (!take(/\(/y)) return problem()
      const row: string[] = []
      do {
        const value = literal()
        if (value === undefined) return problem()
        row.push(value)
        if (rows * columns + row.length > maxCells) return { kind: "limit" }
      } while (take(/,/y))
      if (!take(/\)/y)) return problem()
      columns ||= row.length
      if (row.length !== columns) return problem("mismatch", start)
      records.push(serializeCsvRow(row, ","))
      rows++
    } while (take(/,/y))
    if (pos < sql.length && !take(/;/y)) return problem()
  }
  if (!rows) return { kind: "noData" }
  return { kind: "success", text: records.join("\r\n"), rows, columns, warning }
}
