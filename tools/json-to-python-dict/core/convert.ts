import { parseTree, type Node, type ParseError } from "jsonc-parser"

export const limit = 256 * 1024
const encoder = new TextEncoder()
const outOfRange = new RangeError()

function quote(value: string) {
  if (/\p{Cs}/u.test(value)) throw new SyntaxError()
  // JSON and Python share the basic double-quoted escapes. Hide source
  // controls and bidi overrides without changing the decoded value.
  return JSON.stringify(value).replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, (c) => {
    const hex = c.codePointAt(0)!.toString(16)
    return hex.length > 4
      ? "\\U" + hex.padStart(8, "0")
      : "\\u" + hex.padStart(4, "0")
  })
}

function number(token: string) {
  if (!/[.eE]/.test(token)) {
    if (token.replace(/^-/, "").length > 4300) throw outOfRange
  } else {
    const n = Number(token)
    if (
      !Number.isFinite(n) ||
      (n === 0 && /[1-9]/.test(token.split(/[eE]/)[0]!))
    )
      throw outOfRange
  }
  return token
}

type Result =
  | { code: string }
  | { error: "invalidJson" | "root" | "large" | "number" }

export function convert(text: string): Result | undefined {
  if (text.length > limit || encoder.encode(text).length > limit)
    return { error: "large" }
  if (!text.trim()) return
  let count = 0
  function render(node: Node, depth: number): string {
    if (node.type === "string") return quote(node.value)
    if (node.type === "number")
      return number(text.slice(node.offset, node.offset + node.length))
    if (node.type === "boolean") return node.value ? "True" : "False"
    if (node.type === "null") return "None"
    if (depth >= 32) throw new RangeError()
    const entries = node.children!
    count += entries.length
    if (count > 20000) throw new RangeError()
    const object = node.type === "object"
    if (!entries.length) return object ? "{}" : "[]"
    const indent = "    ".repeat(depth)
    const keys = new Set<string>()
    const lines = entries.map((child) => {
      let prefix = ""
      if (child.type === "property") {
        const key: string = child.children![0]!.value
        if (keys.has(key)) throw new SyntaxError()
        keys.add(key)
        prefix = quote(key) + ": "
        child = child.children![1]!
      }
      return indent + "    " + prefix + render(child, depth + 1) + ","
    })
    return (
      (object ? "{" : "[") +
      "\n" +
      lines.join("\n") +
      "\n" +
      indent +
      (object ? "}" : "]")
    )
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
