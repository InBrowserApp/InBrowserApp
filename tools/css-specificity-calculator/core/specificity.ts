import { compare, selectorSpecificity } from "@csstools/selector-specificity"
import selectorParser from "postcss-selector-parser"

type Counts = ReturnType<typeof selectorSpecificity>
type Row = Counts & { selector: string; highest: boolean }
type Result =
  | { status: "empty" | "invalid" | "nesting" }
  | { status: "ok"; rows: Row[] }

function trimCssWhitespace(source: string) {
  return source.replace(/^[\t\n\f\r ]+|[\t\n\f\r ]+$/g, "")
}

export function calculateSpecificity(
  source: string,
  normalize: (
    selectorList: string,
    prefixes: ReadonlySet<string>
  ) => string | undefined
): Result {
  const input = trimCssWhitespace(source)
  if (!input) return { status: "empty" }

  try {
    const parser = selectorParser()
    const entered = parser.astSync(input)
    if ("trailingComma" in entered && entered.trailingComma)
      return { status: "invalid" }

    const prefixes = new Set<string>()
    const standalone = entered.walk((node) => {
      if (node.type === "nesting") return false
      if (
        "namespaceString" in node &&
        node.namespaceString &&
        node.namespaceString !== "*"
      ) {
        prefixes.add(node.namespaceString)
      }
      return undefined
    })
    if (standalone === false) return { status: "nesting" }

    const canonical = normalize(input, prefixes)
    if (canonical === undefined) return { status: "invalid" }

    const selectors = entered.nodes.map((node) =>
      trimCssWhitespace(node.toString())
    )
    const scores = parser
      .astSync(canonical)
      .nodes.map((node) => selectorSpecificity(node))
    if (scores.length !== selectors.length) return { status: "invalid" }

    const highest = scores.reduce<Counts>(
      (best, counts) => (compare(counts, best) > 0 ? counts : best),
      { a: 0, b: 0, c: 0 }
    )
    const rows = scores.map((counts, index) => ({
      selector: selectors[index]!,
      ...counts,
      highest: scores.length > 1 && compare(counts, highest) === 0,
    }))
    return { status: "ok", rows }
  } catch {
    return { status: "invalid" }
  }
}
