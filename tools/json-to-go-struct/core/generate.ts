export const maxBytes = 1024 * 1024
type Failure = "invalid" | "limit" | "root" | "badName" | "empty"
type Result =
  | { error: Failure }
  | { code: string; source: string; fallback: boolean; numbers: boolean }

const initialisms = new Set([
  "ID",
  "URL",
  "API",
  "IP",
  "UUID",
  "HTTP",
  "HTTPS",
  "JSON",
  "HTML",
  "XML",
  "SQL",
  "URI",
  "UTC",
  "UI",
])
function fieldName(key: string) {
  const name = (
    key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").match(/[A-Za-z0-9]+/g) ?? []
  )
    .map((word) => {
      const upper = word.toUpperCase()
      if (initialisms.has(upper)) return upper
      return (
        upper[0] +
        (word === upper ? word.slice(1).toLowerCase() : word.slice(1))
      )
    })
    .join("")
  return /^[A-Z]/.test(name) ? name : "Field" + name
}
// encoding/json only accepts letters, decimal digits and a subset of ASCII punctuation.
const tagKey = /^[\p{L}\p{Nd}!#$%&()*+./:;<=>?@[\]^_{|}~ -]+$/u

export function generate(text: string, name: string): Result {
  if (
    text.length > maxBytes ||
    new TextEncoder().encode(text).length > maxBytes
  )
    return { error: "limit" }
  if (!text.trim()) return { error: "empty" }
  if (!/^[A-Z][a-zA-Z0-9_]{0,63}$/.test(name)) return { error: "badName" }
  let data: unknown
  try {
    data = JSON.parse(text)
  } catch {
    return { error: "invalid" }
  }
  if (!data || typeof data !== "object") return { error: "root" }
  let numbers = false,
    fallback = false,
    fields = 0
  function infer(
    values: unknown[],
    depth: number,
    indent: string,
    missing = false
  ): string | undefined {
    const known = values.filter((v) => v !== null)
    if (!known.length) return "any"
    const pointer = missing || known.length !== values.length ? "*" : ""
    const first = known[0]
    if (
      known.some(
        (v) =>
          typeof v !== typeof first || Array.isArray(v) !== Array.isArray(first)
      )
    )
      return "any"
    if (typeof first === "number") {
      numbers = true
      return pointer + "json.Number"
    }
    if (typeof first === "boolean") return pointer + "bool"
    if (typeof first === "string") return pointer + "string"
    if (depth > 32) return undefined
    if (Array.isArray(first)) {
      const item = infer(known.flat(), depth + 1, indent)
      return item && pointer + "[]" + item
    }
    const grouped = new Map<string, unknown[]>()
    for (const record of known) {
      for (const [key, value] of Object.entries(record as object)) {
        if (!tagKey.test(key) || key === "-" || key.length > 256) {
          fallback = true
          return pointer + "map[string]any"
        }
        const items = grouped.get(key)
        if (items) items.push(value)
        else {
          if (fields + grouped.size >= 2000) return undefined
          grouped.set(key, [value])
        }
      }
    }
    if (!grouped.size) return pointer + "map[string]any"
    fields += grouped.size
    const names = new Set<string>()
    const nested = indent + "\t"
    const lines = []
    for (const [key, items] of grouped) {
      const base = fieldName(key)
      let field = base
      for (let i = 2; names.has(field); i++) field = base + i
      names.add(field)
      const absent = items.length < known.length
      const type = infer(items, depth + 1, nested, absent)
      if (!type) return undefined
      const tag = key + (absent ? ",omitempty" : "")
      lines.push(nested + field + " " + type + ' `json:"' + tag + '"`')
    }
    return pointer + "struct {\n" + lines.join("\n") + "\n" + indent + "}"
  }
  const type = infer([data], 1, "")
  if (!type) return { error: "limit" }
  const code = "type " + name + " " + type + "\n"
  const source =
    "package model\n\n" + (numbers ? 'import "encoding/json"\n\n' : "") + code
  return { code, source, fallback, numbers }
}
