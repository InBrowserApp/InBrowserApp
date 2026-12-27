import { parseTree, type ParseError } from "jsonc-parser"

export const limit = 100_000
export const sample = "q=C%2B%2B+guide&tag=web&tag=api&page=02"
export const jsonSample = '{"active":true,"id":[7,8]}'
type Result =
  | { text: string; error?: never }
  | {
      error:
        | "noQuery"
        | "invalidURL"
        | "encoding"
        | "invalidJson"
        | "shape"
        | "switch"
        | "large"
      text?: never
    }

function decode(text: string) {
  return decodeURIComponent(text.replace(/\+/g, " "))
}

function toJson(source: string): Result {
  const start = source.trimStart()
  if (start.startsWith("{")) return { error: "switch" }
  let query = source.split("#", 1)[0]!
  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(start)) {
    try {
      query = new URL(source).search
    } catch {
      return { error: "invalidURL" }
    }
  }
  const groups = new Map<string, string[]>()
  try {
    for (const pair of query.replace(/^\?/, "").split("&")) {
      if (!pair) continue
      const index = pair.indexOf("=")
      const key = decode(index < 0 ? pair : pair.slice(0, index))
      const value = index < 0 ? "" : decode(pair.slice(index + 1))
      const group = groups.get(key)
      if (group) group.push(value)
      else groups.set(key, [value])
    }
  } catch {
    return { error: "encoding" }
  }
  if (!groups.size) return { error: "noQuery" }
  const object = Object.fromEntries(
    Array.from(groups, ([key, values]) => [
      key,
      values.length === 1 ? values[0] : values,
    ])
  )
  const text = JSON.stringify(object, null, 2)
  return text.length > limit ? { error: "large" } : { text }
}

function toQuery(source: string): Result {
  const errors: ParseError[] = []
  let root
  try {
    root = parseTree(source, errors, { disallowComments: true })
  } catch {
    // Excessively deep documents can exceed the parser's call stack.
    return { error: "shape" }
  }
  if (!root || errors.length) return { error: "invalidJson" }
  if (root.type !== "object" || !root.children?.length)
    return { error: "shape" }
  const keys = new Set<string>()
  const params = new URLSearchParams()
  let length = 0
  for (const entry of root.children) {
    const key: string = entry.children![0]!.value
    if (keys.has(key) || /\p{Cs}/u.test(key)) return { error: "invalidJson" }
    keys.add(key)
    const node = entry.children![1]!
    const values = node.type === "array" ? node.children! : [node]
    if (!values.length) return { error: "shape" }
    for (const item of values) {
      if (
        item.type !== "string" &&
        item.type !== "number" &&
        item.type !== "boolean"
      )
        return { error: "shape" }
      // Slice the number token to preserve large IDs and decimal notation.
      const value: string =
        item.type === "string"
          ? item.value
          : source.slice(item.offset, item.offset + item.length)
      if (/\p{Cs}/u.test(value)) return { error: "invalidJson" }
      // A long key can expand once per array item. Bound it before encoding.
      length += key.length + value.length + 1
      if (length > limit) return { error: "large" }
      params.append(key, value)
    }
  }
  const text = params.toString()
  return text.length > limit ? { error: "large" } : { text }
}

export function convert(input: string, reverse: boolean): Result {
  if (input.length > limit) return { error: "large" }
  const source = input.trim()
  if (!source) return { text: "" }
  return reverse ? toQuery(source) : toJson(input)
}
