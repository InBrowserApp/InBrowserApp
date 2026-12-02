type Evaluate = (x: number) => number

const functions: Record<string, Evaluate> = {
  abs: Math.abs,
  acos: Math.acos,
  asin: Math.asin,
  atan: Math.atan,
  cos: Math.cos,
  exp: Math.exp,
  ln: Math.log,
  log: Math.log10,
  sin: Math.sin,
  sqrt: Math.sqrt,
  tan: Math.tan,
}

const operators: Record<string, (a: number, b: number) => number> = {
  "+": (a, b) => a + b,
  "-": (a, b) => a - b,
  "*": (a, b) => a * b,
  "/": (a, b) => a / b,
  "^": (a, b) => a ** b,
}
const precedence: Record<string, number> = {
  "+": 1,
  "-": 1,
  "*": 2,
  "/": 2,
  "^": 4,
}
const tokenPattern =
  /\s+|(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|[+\-*/^()]|./gi

export function compileExpression(source: string): Evaluate {
  const formula = source
    .toLowerCase()
    .replace(/^\s*y\s*=\s*/, "")
    .replaceAll("π", "pi")
    .replaceAll("−", "-")
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
  const tokens = (formula.match(tokenPattern) ?? []).filter((token) =>
    token.trim()
  )
  // Limit expression depth and cost before evaluating for each pixel.
  if (tokens.length === 0 || tokens.length > 256)
    throw new Error("Invalid expression")
  let index = 0
  const consume = (expected: string) => {
    if (tokens[index++] !== expected) throw new Error("Invalid expression")
  }

  function atom(): Evaluate {
    const token = tokens[index++]
    if (token === "+" || token === "-") {
      const inner = expression(3)
      return token === "-" ? (x) => -inner(x) : inner
    }
    if (token === "(") {
      const inner = expression(1)
      consume(")")
      return inner
    }
    if (token === "x") return (x) => x
    if (token === "pi") return () => Math.PI
    if (token === "e") return () => Math.E
    if (token && /^[.\d]/.test(token)) {
      const value = Number(token)
      if (Number.isFinite(value)) return () => value
    }
    if (token && Object.hasOwn(functions, token)) {
      const fn = functions[token]!
      consume("(")
      const inner = expression(1)
      consume(")")
      return (x) => fn(inner(x))
    }
    throw new Error("Invalid expression")
  }

  function expression(minimum: number): Evaluate {
    let left = atom()
    while (index < tokens.length) {
      const token = tokens[index]!
      const implicit = /^(?:[a-z.\d]|\()/.test(token)
      const operator = implicit ? "*" : token
      const priority = precedence[operator] ?? 0
      if (priority < minimum) break
      if (!implicit) index++
      const right = expression(priority + (operator === "^" ? 0 : 1))
      const operation = operators[operator]!
      const previous = left
      left = (x) => operation(previous(x), right(x))
    }
    return left
  }

  const evaluate = expression(1)
  if (index !== tokens.length) throw new Error("Invalid expression")
  return evaluate
}
