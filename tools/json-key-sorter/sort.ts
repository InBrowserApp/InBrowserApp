import { visit } from "jsonc-parser"

export const limit = 1024 * 1024
const encoder = new TextEncoder()
type Issue = "large" | "duplicate" | "invalid"
type Frame = {
  array: boolean
  name: string
  prefix: string
  items: Map<string, string>
}

export function sortJson(
  source: string,
  descending: boolean
): { text?: string; error?: Issue } {
  if (source.length > limit || encoder.encode(source).length > limit)
    return { error: "large" }
  if (!source.trim()) return {}
  const stack: Frame[] = []
  let text = "",
    count = 0
  let issue: Issue = "invalid"
  function fail(reason: Issue): never {
    issue = reason
    throw new Error(reason)
  }
  function begin(array: boolean) {
    if (stack.length === 64) fail("large")
    stack.push({ array, name: "", prefix: "", items: new Map() })
  }
  function add(token: string) {
    if (++count > 50000) fail("large")
    const parent = stack.at(-1)
    if (!parent) text = token
    else
      parent.items.set(
        parent.array ? String(parent.items.size) : parent.name,
        parent.prefix + token
      )
  }
  function end() {
    const { array, items } = stack.pop()!
    const names = [...items.keys()]
    if (!array) {
      names.sort()
      if (descending) names.reverse()
    }
    const indent = "  ".repeat(stack.length)
    let block = array ? "[" : "{"
    for (const [i, name] of names.entries())
      block += (i ? ",\n" : "\n") + indent + "  " + items.get(name)
    if (names.length) block += "\n" + indent
    add(block + (array ? "]" : "}"))
  }
  try {
    // Sort decoded names but emit source tokens, including escapes and exact numbers.
    visit(
      source,
      {
        onObjectBegin() {
          begin(false)
        },
        onArrayBegin() {
          begin(true)
        },
        onObjectProperty(name, start, length) {
          const parent = stack.at(-1)!
          if (parent.items.has(name)) fail("duplicate")
          parent.name = name
          parent.prefix = source.slice(start, start + length) + ": "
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
  } catch {
    return { error: issue }
  }
  return text.length > 2 * limit || encoder.encode(text).length > 2 * limit
    ? { error: "large" }
    : { text }
}
