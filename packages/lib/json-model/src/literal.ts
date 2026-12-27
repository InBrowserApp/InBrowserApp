import { parseTree, type Node, type ParseError } from "jsonc-parser"

export const limit = 256 * 1024
const encoder = new TextEncoder()
const outOfRange = new RangeError()

type Syntax = {
  quote: (value: string) => string
  integer: (raw: string) => string | undefined
  object: "{}" | "[]"
  separator: ": " | " => "
  keywords: Record<"true" | "false" | "null", string>
}

function numberLiteral(token: string, syntax: Syntax) {
  if (!/[.eE]/.test(token)) {
    const integer = syntax.integer(token)
    if (integer === undefined) throw outOfRange
    return integer
  }
  const n = Number(token)
  if (!Number.isFinite(n) || (n === 0 && /[1-9]/.test(token.split(/[eE]/)[0]!)))
    throw outOfRange
  return token
}

type Result =
  | { code: string }
  | { error: "invalidJson" | "root" | "large" | "number" }

export function renderLiteral(
  text: string,
  syntax: Syntax
): Result | undefined {
  if (text.length > limit || encoder.encode(text).length > limit)
    return { error: "large" }
  if (!text.trim()) return
  function quote(value: string) {
    if (/\p{Cs}/u.test(value)) throw new SyntaxError()
    return syntax.quote(value)
  }
  let count = 0
  function render(node: Node, depth: number): string {
    if (node.type === "string") return quote(node.value)
    if (node.type === "number")
      return numberLiteral(
        text.slice(node.offset, node.offset + node.length),
        syntax
      )
    if (node.type === "boolean")
      return node.value ? syntax.keywords.true : syntax.keywords.false
    if (node.type === "null") return syntax.keywords.null
    if (depth >= 32) throw new RangeError()
    const entries = node.children!
    count += entries.length
    if (count > 20000) throw new RangeError()
    const brackets = node.type === "object" ? syntax.object : "[]"
    if (!entries.length) return brackets
    const indent = "    ".repeat(depth)
    const keys = new Set<string>()
    const lines = entries.map((child) => {
      let prefix = ""
      if (child.type === "property") {
        const key: string = child.children![0]!.value
        if (keys.has(key)) throw new SyntaxError()
        keys.add(key)
        prefix = quote(key) + syntax.separator
        child = child.children![1]!
      }
      return indent + "    " + prefix + render(child, depth + 1) + ","
    })
    return brackets[0] + "\n" + lines.join("\n") + "\n" + indent + brackets[1]
  }
  try {
    const errors: ParseError[] = []
    const root = parseTree(text, errors, { disallowComments: true })
    if (!root || errors.length) return { error: "invalidJson" }
    if (root.type !== "object" && root.type !== "array")
      return { error: "root" }
    return { code: render(root, 0) }
  } catch (e) {
    if (e === outOfRange) return { error: "number" }
    if (e instanceof RangeError) return { error: "large" }
    return { error: "invalidJson" }
  }
}
