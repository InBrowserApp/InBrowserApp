import { renderLiteral } from "@workspace/json-model/literal"
export { limit } from "@workspace/json-model/literal"

// PHP double quotes interpret dollar signs and backslashes. Keep invisible
// source controls out of the literal without changing the decoded string.
function quote(value: string) {
  const escaped = value.replace(/["$\\\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, (c) => {
    if (c === '"' || c === "$" || c === "\\") return "\\" + c
    if (c === "\n") return "\\n"
    if (c === "\r") return "\\r"
    if (c === "\t") return "\\t"
    return "\\u{" + c.codePointAt(0)!.toString(16) + "}"
  })
  return '"' + escaped + '"'
}

function integer(raw: string) {
  if (raw.length > 20) return
  const value = BigInt(raw)
  if (BigInt.asIntN(64, value) !== value) return
  // PHP parses the positive magnitude before applying the unary minus.
  return raw === "-9223372036854775808" ? "(-9223372036854775807 - 1)" : raw
}

export function convert(text: string) {
  return renderLiteral(text, {
    quote,
    integer,
    object: "[]",
    separator: " => ",
    keywords: { true: "true", false: "false", null: "null" },
  })
}
