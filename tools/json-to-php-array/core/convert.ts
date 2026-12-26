import { parseTree, type Node, type ParseError } from "jsonc-parser"

export const limit = 256 * 1024
const encoder = new TextEncoder()

// PHP double quotes interpret dollar signs and backslashes. Keep invisible
// source controls out of the literal without changing the decoded string.
function quote(value: string) {
  if (/\p{Cs}/u.test(value)) throw new SyntaxError()
  const escaped = value.replace(/["$\\\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, (c) => {
    if (c === '"' || c === "$" || c === "\\") return "\\" + c
    if (c === "\n") return "\\n"
    if (c === "\r") return "\\r"
    if (c === "\t") return "\\t"
    return "\\u{" + c.codePointAt(0)!.toString(16) + "}"
  })
  return '"' + escaped + '"'
}

const numberOutOfRange = new RangeError()

function numberLiteral(raw: string) {
  if (/[.eE]/.test(raw)) {
    const n = Number(raw)
    if (!Number.isFinite(n) || (n === 0 && /[1-9]/.test(raw.split(/[eE]/)[0]!)))
      throw numberOutOfRange
  } else {
    if (raw.length > 20) throw numberOutOfRange
    const integer = BigInt(raw)
    if (BigInt.asIntN(64, integer) !== integer) throw numberOutOfRange
    // PHP parses the positive magnitude before applying the unary minus.
    if (raw === "-9223372036854775808") return "(-9223372036854775807 - 1)"
  }
  return raw
}

type Result =
  | { code: string }
  | { error: "large" | "invalidJson" | "number" | "root" }
export function convert(text: string): Result | undefined {
  if (text.length > limit || encoder.encode(text).length > limit)
    return { error: "large" }
  if (!text.trim()) return
  let count = 0
  function render(node: Node, depth: number): string {
    if (node.type === "string") return quote(node.value)
    if (node.type === "number")
      return numberLiteral(text.slice(node.offset, node.offset + node.length))
    if (node.type === "null" || node.type === "boolean")
      return String(node.value)
    if (depth >= 32) throw new RangeError()
    if (!node.children!.length) return "[]"
    count += node.children!.length
    if (count > 20000) throw new RangeError()
    const indent = "    ".repeat(depth)
    const keys = new Set<string>()
    const rows = node.children!.map((child) => {
      let prefix = ""
      if (child.type === "property") {
        const key: string = child.children![0]!.value
        if (keys.has(key)) throw new SyntaxError()
        keys.add(key)
        prefix = quote(key) + " => "
        child = child.children![1]!
      }
      return indent + "    " + prefix + render(child, depth + 1) + ","
    })
    return "[\n" + rows.join("\n") + "\n" + indent + "]"
  }
  try {
    const issues: ParseError[] = []
    const root = parseTree(text, issues, { disallowComments: true })
    if (!root || issues.length) return { error: "invalidJson" }
    if (root.type !== "array" && root.type !== "object")
      return { error: "root" }
    return { code: render(root, 0) }
  } catch (error) {
    if (error === numberOutOfRange) return { error: "number" }
    if (error instanceof RangeError) return { error: "large" }
    return { error: "invalidJson" }
  }
}
