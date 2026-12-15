export type Side = "plain" | "json"

export function convert(side: Side, input: string) {
  if (!input) return { plain: "", json: "" }
  if (side === "plain") {
    return { plain: input, json: JSON.stringify(input) }
  }

  // Accept the contents of a string copied without its delimiters. Wrapping
  // the original input keeps spaces and treats values like 123 as text.
  const literal = input.trimStart().startsWith('"') ? input : `"${input}"`
  try {
    const plain: string = JSON.parse(literal)
    // Clipboard APIs replace lone UTF-16 surrogates with U+FFFD.
    if (/[\uD800-\uDFFF]/u.test(plain)) {
      return { plain: null, json: input, error: "unpaired" as const }
    }
    return { plain, json: input }
  } catch {
    return { plain: null, json: input, error: "invalid" as const }
  }
}
