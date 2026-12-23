import { SaxesParser } from "saxes"
import { serializeCsvRow } from "@workspace/record-csv/table"

export const limit = 512 * 1024
type Element = {
  name: string
  path: string
  attributes: [string, string][]
  preserve: boolean
  text: string
  children: Element[]
}
type Parsed = { groups: Map<string, Element[]>; suggested: string }
type Reason = "doctype" | "complex" | "namespace"
type Failure =
  | { error: Reason | "large" }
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
  let rejected: Reason | undefined
  function reject(reason: Reason): never {
    rejected = reason
    throw Error(reason)
  }
  const namespaces = new Map<string, string>()
  function checkNamespace(path: string, uri: string) {
    if (namespaces.has(path) && namespaces.get(path) !== uri)
      reject("namespace")
    namespaces.set(path, uri)
  }
  parser.on("doctype", () => reject("doctype"))
  parser.on("opentag", (tag) => {
    const parent = stack.at(-1)
    const path = (parent?.path ?? "") + "/" + tag.name
    if (++count > 20000 || stack.length >= 32 || path.length > 512)
      reject("complex")
    checkNamespace(path, tag.uri)
    const space = tag.attributes["xml:space"]?.value
    const attributes = Object.values(tag.attributes)
      .filter((attr) => attr.uri !== "http://www.w3.org/2000/xmlns/")
      .map(({ name, value, uri }): [string, string] => {
        checkNamespace(path + "/@" + name, uri)
        return [name, value]
      })
    const element: Element = {
      name: tag.name,
      path,
      attributes,
      preserve: space === undefined ? !!parent?.preserve : space === "preserve",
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
  const leaf = !node.children.length
  const text = leaf || node.preserve ? node.text : node.text.trim()
  if (text || (leaf && !node.attributes.length)) fields.set(key, node.text)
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

export function flatten(elements: Element[]) {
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
  return { names: [...headers], records }
}
export function convert(
  table: ReturnType<typeof flatten>,
  delimiter: string,
  protect: boolean
) {
  if (!table) return null
  const { names, records } = table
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
