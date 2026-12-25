import { parseTree, type Node, type ParseError } from "jsonc-parser"

export const limit = 256 * 1024
export type Dialect = "SQLite" | "PostgreSQL"
const encoder = new TextEncoder()
export function validName(name: string, dialect: Dialect) {
  return (
    !!name.trim() &&
    !/[\p{Cc}\p{Cs}]/u.test(name) &&
    encoder.encode(name).length <= (dialect === "SQLite" ? 255 : 63)
  )
}
function identifier(name: string) {
  return '"' + name.replaceAll('"', '""') + '"'
}
function quote(text: string, dialect: Dialect) {
  const escaped = text.replaceAll("'", "''")
  // Keep line endings independent of clipboard normalization and SQLite database encoding.
  if (dialect === "SQLite" && /[\r\n]/.test(text)) {
    const encoded = escaped
      .replaceAll("%", "%25")
      .replaceAll("\r", "%0D")
      .replaceAll("\n", "%0A")
    return `replace(replace(replace('${encoded}', '%0D', char(13)), '%0A', char(10)), '%25', '%')`
  }
  if (dialect === "PostgreSQL" && /[\\\r\n]/.test(text)) {
    return (
      "E'" +
      escaped
        .replaceAll("\\", "\\\\")
        .replaceAll("\r", "\\r")
        .replaceAll("\n", "\\n") +
      "'"
    )
  }
  return "'" + escaped + "'"
}
function inspect(node: Node): "invalidText" | "invalidJson" | undefined {
  if (node.type === "string" && /\0|\p{Cs}/u.test(node.value))
    return "invalidText"
  if (node.type === "object") {
    const keys = new Set<string>()
    for (const field of node.children!) {
      const key = field.children![0]!.value
      if (keys.has(key)) return "invalidJson"
      keys.add(key)
    }
  }
  for (const child of node.children ?? []) {
    const error = inspect(child)
    if (error) return error
  }
  return undefined
}
export function prepare(text: string, dialect: Dialect) {
  if (text.length > limit || encoder.encode(text).length > limit)
    return { error: "large" as const }
  if (!text.trim()) return
  let root: Node
  try {
    const issues: ParseError[] = []
    const tree = parseTree(text, issues, { disallowComments: true })
    if (!tree || issues.length) return { error: "invalidJson" as const }
    const error = inspect(tree)
    if (error) return { error }
    root = tree
  } catch {
    return { error: "invalidJson" as const }
  }
  const records = root.type === "array" ? root.children! : [root]
  if (!records.length || records.some((r) => r.type !== "object"))
    return { error: "invalidRecords" as const }
  const names = new Set<string>()
  const rows = records.map((record) => {
    const row = new Map<string, Node>()
    for (const field of record.children!) {
      const key: string = field.children![0]!.value
      names.add(key)
      row.set(key, field.children![1]!)
    }
    return row
  })
  if (!names.size) return { error: "invalidRecords" as const }
  if (names.size > 256 || names.size * rows.length > 50000)
    return { error: "large" as const }
  const columns = Array.from(names)
  if (
    columns.some((key) => !validName(key, dialect)) ||
    (dialect === "SQLite" &&
      new Set(
        columns.map((key) => key.replace(/[A-Z]/g, (c) => c.toLowerCase()))
      ).size !== names.size)
  )
    return { error: "invalidColumn" as const }
  function literal(node: Node | undefined) {
    if (!node || node.type === "null") return "NULL"
    if (node.type === "boolean")
      return dialect === "SQLite"
        ? node.value
          ? "1"
          : "0"
        : node.value
          ? "TRUE"
          : "FALSE"
    if (node.type === "string") return quote(node.value, dialect)
    // Keep numeric lexemes, including integers beyond Number.MAX_SAFE_INTEGER.
    const raw = text.slice(node.offset, node.offset + node.length)
    return node.type === "number" ? raw : quote(raw, dialect)
  }
  const header = " (" + columns.map(identifier).join(", ") + ") VALUES\n"
  const batches: string[] = []
  for (let start = 0; start < rows.length; start += 500) {
    const values = rows
      .slice(start, start + 500)
      .map(
        (row) =>
          "  (" + columns.map((k) => literal(row.get(k))).join(", ") + ")"
      )
    batches.push(header + values.join(",\n") + ";")
  }
  return {
    sql(table: string, schema: string) {
      const target = [schema, table].filter(Boolean).map(identifier).join(".")
      return (
        batches.map((batch) => "INSERT INTO " + target + batch).join("\n\n") +
        "\n"
      )
    },
    rows: rows.length,
    columns: names.size,
  }
}
