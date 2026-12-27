import { renderLiteral } from "@workspace/json-model/literal"
export { limit } from "@workspace/json-model/literal"

function quote(value: string) {
  // JSON and Python share the basic double-quoted escapes. Hide source
  // controls and bidi overrides without changing the decoded value.
  return JSON.stringify(value).replace(/[\p{Cc}\p{Cf}\p{Zl}\p{Zp}]/gu, (c) => {
    const hex = c.codePointAt(0)!.toString(16)
    return hex.length > 4
      ? "\\U" + hex.padStart(8, "0")
      : "\\u" + hex.padStart(4, "0")
  })
}

export function convert(text: string) {
  return renderLiteral(text, {
    quote,
    object: "{}",
    separator: ": ",
    keywords: { true: "True", false: "False", null: "None" },
    integer: (token) =>
      token.replace(/^-/, "").length <= 4300 ? token : undefined,
  })
}
