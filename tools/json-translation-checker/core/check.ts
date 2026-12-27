import { visit } from "jsonc-parser"

export const limit = 1024 * 1024
export const categories = ["missing", "extra", "empty", "type", "tokens"] as const
type Category = (typeof categories)[number]
type Dictionary = Record<string, unknown>
export type Finding = { category: Category; path: string; detail?: string }
type Parsed = {
  data?: Dictionary
  error?: "invalid" | "duplicate" | "large"
}

export function parse(text: string): Parsed {
  if (text.length > limit || new TextEncoder().encode(text).length > limit)
    return { error: "large" }
  const source = text.trim()
  if (!source) return {}
  if (!source.startsWith("{")) return { error: "invalid" }

  // Catch duplicate decoded names before JSON.parse keeps only the last value.
  const stack: Set<string>[] = []
  let error: Parsed["error"] = "invalid"
  function fail(issue: NonNullable<Parsed["error"]>): never {
    error = issue
    throw new Error(issue)
  }
  function begin() {
    if (stack.length === 64) fail("large")
    stack.push(new Set())
  }
  try {
    visit(source, {
      onObjectBegin: begin,
      onArrayBegin: begin,
      onObjectProperty(key) {
        const names = stack.at(-1)!
        if (names.has(key)) fail("duplicate")
        names.add(key)
      },
      onObjectEnd: () => { stack.pop() },
      onArrayEnd: () => { stack.pop() },
      onError: () => fail("invalid"),
    }, { disallowComments: true })
    return { data: JSON.parse(source) as Dictionary }
  } catch {
    return { error }
  }
}

function kind(value: unknown) {
  if (value === null) return "null"
  if (Array.isArray(value)) return "array"
  return typeof value
}

function tokens(text: string) {
  const pattern = /\{\{\s*(\d+|[a-zA-Z_][\w.-]*)\s*\}\}|\{(\d+|[a-zA-Z_][\w.-]*)\}/g
  return Array.from(text.matchAll(pattern), ([,double,single]) =>
    double ? "{{" + double + "}}" : "{" + single + "}"
  ).sort().join(" ")
}

// Stop expanding shared parent paths before a small file can produce a huge report.
export function compare(source: Dictionary, target: Dictionary) {
  const rows: Finding[] = []
  let remaining = 2 * limit
  function walk(a: Dictionary, b: Dictionary, parent: string) {
    for (const key of new Set([...Object.keys(a), ...Object.keys(b)])) {
      const path = parent + "[" + (Array.isArray(a) ? key : JSON.stringify(key)) + "]"
      remaining -= path.length
      if (remaining < 0) return
      if (!Object.hasOwn(a, key)) rows.push({ category: "extra", path })
      else if (!Object.hasOwn(b, key)) rows.push({ category: "missing", path })
      else {
        const left = a[key]
        const right = b[key]
        if (kind(left) !== kind(right)) {
          rows.push({category:"type",path,detail:kind(left)+" → "+kind(right)})
        } else if (typeof left === "string" && typeof right === "string") {
          if (left.trim() && !right.trim()) rows.push({category:"empty",path})
          else {
            const from = tokens(left)
            const to = tokens(right)
            if (from !== to) rows.push({category:"tokens",path,detail:(from || "∅")+" → "+(to || "∅")})
          }
        } else if (left && typeof left === "object") {
          walk(left as Dictionary, right as Dictionary, path)
          if (remaining < 0) return
        }
      }
    }
  }
  walk(source,target,"$")
  return remaining < 0 ? undefined : rows
}
