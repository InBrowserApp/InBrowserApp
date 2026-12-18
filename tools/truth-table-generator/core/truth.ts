const aliases: Record<string, string> = {
  "!": "¬",
  "~": "¬",
  NOT: "¬",
  "&": "∧",
  "&&": "∧",
  AND: "∧",
  "^": "⊕",
  XOR: "⊕",
  "|": "∨",
  "||": "∨",
  OR: "∨",
  "->": "→",
  "=>": "→",
  "<->": "↔",
  "<=>": "↔",
  IFF: "↔",
}
const order = ["↔", "→", "∨", "⊕", "∧"]
const binary: Record<string, (a: number, b: number) => number> = {
  "∧": (a, b) => a & b,
  "∨": (a, b) => a | b,
  "⊕": (a, b) => a ^ b,
  "→": (a, b) => Number(a <= b),
  "↔": (a, b) => Number(a === b),
}
type Problem =
  | "unknown"
  | "operator"
  | "operand"
  | "missing"
  | "extra"
  | "limit"
class SyntaxIssue {
  constructor(
    readonly error: Problem,
    readonly position: number
  ) {}
}
type Node = { text: string; evaluate: (row: Record<string, number>) => number }

function compile(text: string) {
  const tokens = Array.from(
    text.matchAll(/[a-zA-Z]+|<->|<=>|->|=>|&&|\|\||\S/gu),
    (match) => {
      const raw = match[0]
      const name = /^[A-Za-z]+$/.test(raw) ? raw.toUpperCase() : raw
      return { symbol: aliases[name] ?? name, position: match.index + 1 }
    }
  )
  let index = 0
  let operations = 0
  const variables = new Set<string>()
  const columns = new Map<string, Node>()
  const peek = () => tokens[index]?.symbol ?? ""
  function fail(error: Problem): never {
    throw new SyntaxIssue(error, tokens[index]?.position ?? text.length + 1)
  }
  function unexpected() {
    fail(/^[A-Z01(¬]$/.test(peek()) ? "operator" : "unknown")
  }
  function add(node: Node) {
    if (++operations > 32) fail("limit")
    columns.set(node.text, node)
    return node
  }
  function primary(): Node {
    const symbol = peek()
    if (!symbol || order.includes(symbol) || symbol === ")") fail("operand")
    if (symbol === "(") {
      index++
      const inside = expression()
      if (!peek()) fail("missing")
      if (peek() !== ")") unexpected()
      index++
      return inside
    }
    if (symbol === "¬") {
      index++
      const child = primary()
      return add({
        text: "¬" + child.text,
        evaluate: (row) => 1 - child.evaluate(row),
      })
    }
    if (!/^[A-Z01]$/.test(symbol)) fail("unknown")
    index++
    if (symbol === "0" || symbol === "1")
      return { text: symbol, evaluate: () => Number(symbol) }
    variables.add(symbol)
    if (variables.size > 8) fail("limit")
    return { text: symbol, evaluate: (row) => row[symbol]! }
  }
  function expression(min = 0): Node {
    let node = primary()
    while (order.indexOf(peek()) >= min) {
      const op = peek()
      index++
      const left = node
      const right = expression(order.indexOf(op) + (op === "→" ? 0 : 1))
      node = add({
        text: "(" + left.text + " " + op + " " + right.text + ")",
        evaluate: (row) => binary[op]!(left.evaluate(row), right.evaluate(row)),
      })
    }
    return node
  }
  const final = expression()
  if (peek() === ")") fail("extra")
  if (peek()) unexpected()
  columns.delete(final.text)
  return {
    variables: [...variables].sort(),
    columns: [...columns.values()],
    final,
  }
}

export function calculate(text: string, steps: boolean) {
  if (!text.trim()) return null
  if (text.length > 160) return new SyntaxIssue("limit", 1)
  try {
    const { variables, columns, final } = compile(text)
    const visible = steps ? columns : []
    let count = 0
    const rows = Array.from({ length: 2 ** variables.length }, (_, i) => {
      const row: Record<string, number> = {}
      const inputs = variables.map(
        (v, j) => (row[v] = (i >> (variables.length - j - 1)) & 1)
      )
      const value = final.evaluate(row)
      count += value
      return [...inputs, ...visible.map((c) => c.evaluate(row)), value]
    })
    return {
      hasSteps: columns.length > 0,
      headers: [...variables, ...visible.map((c) => c.text)],
      formula: final.text,
      rows,
      count,
      kind:
        count === 0
          ? "contradiction"
          : count === rows.length
            ? "tautology"
            : "contingency",
    } as const
  } catch (e) {
    if (e instanceof SyntaxIssue) return e
    throw e
  }
}
