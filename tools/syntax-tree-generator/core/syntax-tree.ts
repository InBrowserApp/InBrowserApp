export type SyntaxNode = { label: string; children: SyntaxNode[] }

type BracketGroup = {
  close: "]" | ")"
  offset: number
  node?: SyntaxNode
}

type ParseError =
  | "missingLabel"
  | "unclosed"
  | "wrongClose"
  | "unexpectedClose"
  | "extraContent"

type ParseResult =
  | { kind: "empty" }
  | { kind: "tree"; tree: SyntaxNode }
  | { kind: "error"; error: ParseError; offset: number }

export function parseSyntaxTree(input: string): ParseResult {
  const stack: BracketGroup[] = []
  let tree: SyntaxNode | undefined

  for (const match of input.matchAll(/[()[\]]|[^()[\]]+/gu)) {
    const token = match[0].trim()
    if (!token) continue

    const offset = match.index + match[0].indexOf(token)
    const current = stack.at(-1)
    if (token === "[" || token === "(") {
      if (current && !current.node) {
        return { kind: "error", error: "missingLabel", offset }
      }
      if (tree && !current) {
        return { kind: "error", error: "extraContent", offset }
      }
      stack.push({ close: token === "[" ? "]" : ")", offset })
      continue
    }

    if (token === "]" || token === ")") {
      if (!current) return { kind: "error", error: "unexpectedClose", offset }
      if (token !== current.close) {
        return { kind: "error", error: "wrongClose", offset }
      }
      if (!current.node) return { kind: "error", error: "missingLabel", offset }
      stack.pop()
      continue
    }

    if (!current) return { kind: "error", error: "extraContent", offset }

    const text = token.replace(/\s+/gu, " ")
    if (current.node) {
      current.node.children.push({ label: text, children: [] })
    } else {
      const parts = /^(\S+)(?: (.*))?$/u.exec(text)!
      const terminal = parts[2]
      current.node = {
        label: parts[1]!,
        children: terminal ? [{ label: terminal, children: [] }] : [],
      }
      const parent = stack.at(-2)?.node
      if (parent) parent.children.push(current.node)
      else tree = current.node
    }
  }

  const unclosed = stack.at(-1)
  if (unclosed) {
    return { kind: "error", error: "unclosed", offset: unclosed.offset }
  }
  return tree ? { kind: "tree", tree } : { kind: "empty" }
}
