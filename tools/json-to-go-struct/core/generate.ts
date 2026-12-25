import { visit } from "jsonc-parser"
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
    key.replace(/([a-z0-9])([A-Z])/g, "$1 $2").match(/[A-Za-z]+|[0-9]+/g) ?? []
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

// Validate every branch before JSON.parse can collapse duplicate properties.
function validate(text: string) {
  const scopes: Set<string>[] = []
  function enter() {
    if (scopes.length === 32) throw new RangeError()
    scopes.push(new Set())
  }
  function exit() {
    scopes.pop()
  }
  visit(
    text,
    {
      onObjectBegin: enter,
      onArrayBegin: enter,
      onObjectEnd: exit,
      onArrayEnd: exit,
      onObjectProperty(key) {
        const keys = scopes.at(-1)!
        if (keys.has(key)) throw new SyntaxError()
        keys.add(key)
      },
      onError() {
        throw new SyntaxError()
      },
    },
    { disallowComments: true }
  )
}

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
    validate(text)
    data = JSON.parse(text)
  } catch (error) {
    return { error: error instanceof RangeError ? "limit" : "invalid" }
  }
  if (!data || typeof data !== "object") return { error: "root" }
  let numbers = false,
    fallback = false,
    fields = 0
  function infer(
    values: unknown[],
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
    if (Array.isArray(first)) {
      const item = infer(known.flat(), indent)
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
    const names = new Map<string, number>()
    const nested = indent + "\t"
    const lines = []
    for (const [key, items] of grouped) {
      const base = fieldName(key)
      let field = base
      let next = names.get(base) ?? 2
      while (names.has(field)) field = base + next++
      names.set(field, 2)
      names.set(base, next)
      const absent = items.length < known.length
      const type = infer(items, nested, absent)
      if (!type) return undefined
      const tag = key + (absent ? ",omitempty" : "")
      lines.push(nested + field + " " + type + ' `json:"' + tag + '"`')
    }
    return pointer + "struct {\n" + lines.join("\n") + "\n" + indent + "}"
  }
  const type = infer([data], "")
  if (!type) return { error: "limit" }
  const code = "type " + name + " " + type + "\n"
  const source =
    "package model\n\n" + (numbers ? 'import "encoding/json"\n\n' : "") + code
  return { code, source, fallback, numbers }
}
