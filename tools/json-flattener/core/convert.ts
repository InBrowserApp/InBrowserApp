import { visit } from "jsonc-parser"
export const limit = 1024 * 1024
const maxDepth = 64
const maxNodes = 50000
const encoder = new TextEncoder()
function exceedsLimit(text: string) {
  return text.length > limit || encoder.encode(text).length > limit
}
type Issue = "large" | "path" | "invalid" | "root"
function fail(message: Issue): never {
  throw new Error(message)
}
type Key = string | number
// Leaves retain their original JSON tokens, including arbitrary-precision numbers.
type Tree = string | Map<Key, Tree>

function read(source: string) {
  const stack: { array: boolean; key: string; children: Map<Key, Tree> }[] = []
  let root: Tree = ""
  let count = 0
  function add(value: Tree) {
    if (++count > maxNodes) fail("large")
    const parent = stack.at(-1)
    if (!parent) root = value
    else {
      const { children } = parent
      const key = parent.array ? children.size : parent.key
      if (children.has(key)) fail("invalid")
      children.set(key, value)
    }
  }
  function begin(array: boolean) {
    if (stack.length >= maxDepth) fail("large")
    stack.push({ array, key: "", children: new Map() })
  }
  function end() {
    const { children, array } = stack.pop()!
    add(children.size ? children : array ? "[]" : "{}")
  }
  visit(
    source,
    {
      onObjectBegin() {
        begin(false)
      },
      onArrayBegin() {
        begin(true)
      },
      onObjectProperty(name) {
        stack.at(-1)!.key = name
      },
      onObjectEnd: end,
      onArrayEnd: end,
      onLiteralValue(_value, start, length) {
        add(source.slice(start, start + length))
      },
      onError() {
        fail("invalid")
      },
    },
    { disallowComments: true }
  )
  return root as Tree
}

function flatten(root: Map<Key, Tree>) {
  const flat = new Map<Key, Tree>()
  let size = 0
  function walk(tree: Tree, path: string) {
    if (typeof tree === "string") {
      // Stop long shared prefixes multiplying across many leaves.
      size += path.length + tree.length
      if (size > limit) fail("large")
      flat.set(path, tree)
      return
    }
    for (const [key, child] of tree) {
      const part =
        typeof key === "number"
          ? "[" + key + "]"
          : !key || /[.[\]]/.test(key)
            ? "[" + JSON.stringify(key) + "]"
            : (path ? "." : "") + key
      walk(child, path + part)
    }
  }
  walk(root, "")
  return flat
}
function split(path: string, depth: number) {
  const parts: Key[] = []
  const token = /\[(0|[1-9]\d*)\]|\[("(?:[^"\\]|\\.)*")\]|(\.?)([^.[\]]+)/y
  while (token.lastIndex < path.length) {
    if (parts.length >= depth) fail("large")
    const match = token.exec(path)
    if (!match) fail("path")
    const [, index, quoted, dot, name] = match
    if (index !== undefined) parts.push(Number(index))
    else if (quoted) parts.push(JSON.parse(quoted))
    else {
      if (Boolean(dot) !== Boolean(parts.length)) fail("path")
      parts.push(name!)
    }
  }
  if (!parts.length) fail("path")
  return parts
}
function unflatten(flat: Map<Key, Tree>) {
  const root = new Map<Key, Tree>()
  let count = 1
  for (const [path, value] of flat) {
    if (typeof path !== "string" || typeof value !== "string") fail("path")
    // An empty container has its own level even though it is stored as a leaf.
    const parts = split(
      path,
      value === "[]" || value === "{}" ? maxDepth - 1 : maxDepth
    )
    let node = root
    for (const [i, key] of parts.entries()) {
      if (node.size && typeof node.keys().next().value !== typeof key)
        fail("path")
      const end = i === parts.length - 1
      let next = node.get(key)
      if (next === undefined) {
        if (++count > maxNodes) fail("large")
        next = end ? value : new Map<Key, Tree>()
        node.set(key, next)
      } else if (end || typeof next === "string") fail("path")
      if (typeof next !== "string") node = next
    }
  }
  return root
}

function print(tree: Tree, depth = 0): string {
  if (typeof tree === "string") return tree
  const array = typeof tree.keys().next().value === "number"
  const lines: string[] = []
  const indent = "  ".repeat(depth)
  for (const [key, value] of tree) {
    const line = indent + "  "
    if (typeof key === "number") {
      if (key >= tree.size) fail("path")
      lines[key] = line + print(value, depth + 1)
    } else
      lines.push(line + JSON.stringify(key) + ": " + print(value, depth + 1))
  }
  return (
    (array ? "[" : "{") +
    "\n" +
    lines.join(",\n") +
    "\n" +
    indent +
    (array ? "]" : "}")
  )
}
export function convert(
  source: string,
  reverse: boolean
): { text?: string; error?: Issue } {
  if (exceedsLimit(source)) return { error: "large" }
  if (!source.trim()) return {}
  try {
    const root = read(source)
    if (typeof root === "string") {
      if (root === "[]" || root === "{}") return { text: root }
      return { error: "root" }
    }
    const text = print(reverse ? unflatten(root) : flatten(root))
    if (exceedsLimit(text)) return { error: "large" }
    return { text }
  } catch (error) {
    const message = (error as Error).message
    return {
      error: message === "large" || message === "invalid" ? message : "path",
    }
  }
}
