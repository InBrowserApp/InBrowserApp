import { visit } from "jsonc-parser"

export const maxBytes = 1024 * 1024
type Failure = "empty" | "invalid" | "limit" | "badName" | "root"
export type Result = { error: Failure } | { code: string; unknown: boolean }
export type Shape<N> =
  | "string"
  | "bool"
  | N
  | null
  | Shape<N>[]
  | Map<string, Shape<N>>
export type Sample<N> =
  | { error: Failure }
  | { data: Shape<N>[] | Map<string, Shape<N>> }

// Keep only types and keys. Reading numeric tokens avoids inferring long from a rounded decimal.
function parse<N>(
  text: string,
  numberType: (token: string) => N,
  allowEmptyKeys: boolean
) {
  const root: Shape<N>[] = []
  const stack: (Map<string, Shape<N>> | Shape<N>[])[] = [root]
  let nodes = 0
  let key = ""
  function add(value: Shape<N>) {
    if (++nodes > 100_000) throw new RangeError()
    const parent = stack.at(-1)!
    if (Array.isArray(parent)) parent.push(value)
    else parent.set(key, value)
  }
  function enter(value: Shape<N>[] | Map<string, Shape<N>>) {
    if (stack.length > 32) throw new RangeError()
    add(value)
    stack.push(value)
  }
  function exit() {
    stack.pop()
  }
  function invalid(): never {
    throw new SyntaxError()
  }
  visit(
    text,
    {
      onObjectBegin: () => enter(new Map()),
      onArrayBegin: () => enter([]),
      onObjectEnd: exit,
      onArrayEnd: exit,
      onObjectProperty(name) {
        if (!allowEmptyKeys && !name) invalid()
        if (name.length > 256) throw new RangeError()
        if (
          (stack.at(-1) as Map<string, Shape<N>>).has(name) ||
          /\p{Cs}/u.test(name)
        )
          invalid()
        key = name
      },
      onLiteralValue(v, offset, length) {
        if (typeof v === "number") {
          add(numberType(text.slice(offset, offset + length)))
        } else if (typeof v === "string") {
          if (/\p{Cs}/u.test(v)) invalid()
          add("string")
        } else add(v === null ? null : "bool")
      },
      onError: invalid,
    },
    { disallowComments: true }
  )
  return root[0]
}

function splitWords(key: string) {
  return key
    .replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")
    .replace(/([a-z0-9])([A-Z])/g, "$1 $2")
    .match(/[a-zA-Z0-9]+/g)
}
export function snakeCase(key: string) {
  const name = splitWords(key)?.join("_").toLowerCase() ?? "field"
  return /^\d/.test(name) ? "field_" + name : name
}
export function pascal(key: string) {
  const name =
    splitWords(key)
      ?.map((w) => w[0]!.toUpperCase() + w.slice(1).toLowerCase())
      .join("") ?? "Field"
  return /^\d/.test(name) ? "Field" + name : name
}
export function unique(
  base: string,
  used: Map<string, number>,
  separator = "_"
) {
  let name = base
  let next = used.get(base) ?? 2
  while (used.has(name)) name = base + separator + next++
  used.set(name, 2)
  used.set(base, next)
  return name
}
export function quote(key: string) {
  return JSON.stringify(key).replace(
    /[\u007f-\uffff]/g,
    (c) => "\\u" + c.charCodeAt(0).toString(16).padStart(4, "0")
  )
}
export function readSample<N>(
  text: string,
  numberType: (token: string) => N,
  allowEmptyKeys = true
): Sample<N> {
  if (
    text.length > maxBytes ||
    new TextEncoder().encode(text).length > maxBytes
  )
    return { error: "limit" }
  if (!text.trim()) return { error: "empty" }
  try {
    const data = parse(text, numberType, allowEmptyKeys)
    if (Array.isArray(data) || data instanceof Map) return { data }
    return { error: "root" }
  } catch (error) {
    return { error: error instanceof RangeError ? "limit" : "invalid" }
  }
}

// Count fields across the entire model, but merge repeated keys within each record set.
export function createFieldGrouper() {
  let fields = 0
  return function group<T>(records: Map<string, T>[]) {
    const grouped = new Map<string, T[]>()
    for (const record of records)
      for (const [key, value] of record) {
        const items = grouped.get(key)
        if (items) items.push(value)
        else {
          if (++fields > 2000) throw new RangeError()
          grouped.set(key, [value])
        }
      }
    return grouped
  }
}
