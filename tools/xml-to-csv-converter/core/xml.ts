import { SaxesParser } from "saxes"
import { serializeCsvRow } from "@workspace/record-csv/table"

export const limit = 512 * 1024
type Element = {
  name: string
  path: string
  attributes: [string, string][]
  text: string
  children: Element[]
}
type Parsed = { groups: Map<string, Element[]>; suggested: string }
type Failure =
  | { error: "doctype" | "complex" | "large" }
  | { error: "invalid"; line: number; column: number }

export function parse(source: string): Parsed | Failure | null {
  if (source.length > limit || new TextEncoder().encode(source).length > limit)
    return { error: "large" }
  if (!source.trim()) return null
  const parser = new SaxesParser({ xmlns: true })
  const groups = new Map<string, Element[]>()
  const stack: Element[] = []
  let count = 0
  let suggested = ""
  let depth = Infinity
  let rejected: "complex" | "doctype" | undefined
  function reject(reason: "complex" | "doctype"): never {
    rejected = reason
    throw Error(reason)
  }
  parser.on("doctype", () => reject("doctype"))
  parser.on("opentag", (tag) => {
    const parent = stack.at(-1)
    const path = (parent?.path ?? "") + "/" + tag.name
    if (++count > 20000 || stack.length >= 32 || path.length > 512)
      reject("complex")
    const attributes = Object.values(tag.attributes)
      .filter((attr) => attr.uri !== "http://www.w3.org/2000/xmlns/")
      .map(({ name, value }): [string, string] => [name, value])
    const element: Element = {
      name: tag.name,
      path,
      attributes,
      text: "",
      children: [],
    }
    const matches = groups.get(path) ?? []
    matches.push(element)
    groups.set(path, matches)
    if (groups.size > 512) reject("complex")
    if (!parent) suggested = path
    if (matches.length === 2 && stack.length < depth) {
      suggested = path
      depth = stack.length
    }
    parent?.children.push(element)
    stack.push(element)
  })
  parser.on("closetag", () => stack.pop())
  function append(text: string) {
    const current = stack.at(-1)
    if (current) current.text += text
  }
  parser.on("text", append)
  parser.on("cdata", append)
  try {
    parser.write(source).close()
    return { groups, suggested }
  } catch {
    return rejected
      ? { error: rejected }
      : {
          error: "invalid",
          line: parser.line,
          column: Math.max(1, parser.column),
        }
  }
}

function collect(node: Element, key: string, fields: Map<string, string>) {
  for (const [name, value] of node.attributes)
    fields.set(key + "/@" + name, value)
  if (node.text.trim() || (!node.children.length && !node.attributes.length))
    fields.set(key, node.text)
  const counts = new Map<string, number>()
  for (const child of node.children) {
    const n = (counts.get(child.name) ?? 0) + 1
    counts.set(child.name, n)
    collect(
      child,
      key + "/" + child.name + (n > 1 ? "[" + n + "]" : ""),
      fields
    )
  }
}

export function convert(
  elements: Element[],
  delimiter: string,
  protect: boolean
) {
  const headers = new Set<string>()
  const records: Map<string, string>[] = []
  for (const element of elements) {
    const fields = new Map<string, string>()
    collect(element, element.name, fields)
    for (const key of fields.keys()) headers.add(key)
    if (headers.size > 100 || headers.size * elements.length > 100000)
      return null
    records.push(fields)
  }
  const names = [...headers]
  let risky = false
  const rows = records.map((record) =>
    names.map((name) => {
      const value = record.get(name) ?? ""
      if (
        /^\s*[=+@\-＝＋＠－]/u.test(value) &&
        !/^[-+]\d+(?:\.\d+)?$/.test(value)
      ) {
        risky = true
        if (protect) return "'" + value
      }
      return value
    })
  )
  const text =
    [names, ...rows]
      .map((row) => serializeCsvRow(row, delimiter))
      .join("\r\n") + "\r\n"
  return { names, rows, text, risky }
}
