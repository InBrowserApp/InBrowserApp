import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 50 })
const pi = D.acos(-1)
const quarter = pi.div(2)
const e = D.exp(1)

type Failure =
  | "syntax"
  | "zero"
  | "range"
  | "domain"
  | "factorialLimit"
  | "limit"
  | "missing"
function fail(reason: Failure): never {
  throw reason
}
function check(n: Decimal) {
  if (n.isNaN()) fail("domain")
  if (!n.isFinite() || n.e > 307 || n.e < -300) fail("range")
  return n
}
function factorial(n: Decimal) {
  if (!n.isInteger() || n.lt(0) || n.gt(170)) fail("factorialLimit")
  let result = new D(1)
  for (let i = 2; i <= n.toNumber(); i++) result = result.times(i)
  return result
}

function apply(name: string, x: Decimal, degrees: boolean) {
  switch (name) {
    case "sqrt":
      return x.sqrt()
    case "ln":
    case "log":
      if (x.lte(0)) fail("domain")
      return name === "ln" ? x.ln() : D.log10(x)
    case "asin":
    case "acos":
    case "atan": {
      const angle =
        name === "asin" ? x.asin() : name === "acos" ? x.acos() : x.atan()
      return degrees ? angle.times(180).div(pi) : angle
    }
    case "sin":
    case "cos":
    case "tan": {
      if (x.abs().gt("1e12")) fail("range")
      const turn = degrees ? x.div(90) : x.div(quarter)
      // Account for rounding of expressions such as 3*pi/2.
      if (
        turn.isInt() ||
        (!turn.round().isZero() && turn.minus(turn.round()).abs().lt("1e-36"))
      ) {
        const i = (turn.round().mod(4).toNumber() + 4) % 4
        if (name === "tan" && i % 2) fail("domain")
        return new D(name === "cos" ? [1, 0, -1, 0][i]! : [0, 1, 0, -1][i]!)
      }
      const angle = degrees ? x.times(pi).div(180) : x
      return name === "sin"
        ? angle.sin()
        : name === "cos"
          ? angle.cos()
          : angle.tan()
    }
    default:
      return fail("syntax")
  }
}

function parse(text: string, degrees: boolean, answer?: Decimal) {
  if (text.length > 256) fail("limit")
  const input = text
    .toLowerCase()
    .replaceAll("−", "-")
    .replaceAll("×", "*")
    .replaceAll("÷", "/")
    .replaceAll("π", "pi")
    .replaceAll("√", "sqrt")
    .replace(/[,٫]/g, ".")
    .replace(/[٠-٩۰-۹०-९๐-๙０-９]/g, (c) =>
      String(
        "٠١٢٣٤٥٦٧٨٩۰۱۲۳۴۵۶۷۸۹०१२३४५६७८९๐๑๒๓๔๕๖๗๘๙０１２３４５６７８９".indexOf(
          c
        ) % 10
      )
    )
  const tokens =
    input.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|[a-z]+|\S/g) ?? []
  let pos = 0
  function eat(op: string) {
    if (tokens[pos] !== op) return false
    pos++
    return true
  }
  function group() {
    if (!eat("(")) fail("syntax")
    const x = sum()
    if (!eat(")")) fail("syntax")
    return x
  }
  function atom(): Decimal {
    if (tokens[pos] === "(") return group()
    const token = tokens[pos++]
    if (!token) fail("syntax")
    if (token === "pi") return pi
    if (token === "e") return e
    if (token === "ans") return answer ?? fail("missing")
    if (/^[.0-9]/.test(token)) {
      if (/e[+-]?\d{5}/.test(token)) fail("range")
      return check(new D(token))
    }
    return check(apply(token, group(), degrees))
  }
  function power(): Decimal {
    if (eat("-")) return power().neg()
    if (eat("+")) return power()
    let x = atom()
    while (eat("!")) x = check(factorial(x))
    if (eat("^")) {
      const y = power()
      if (x.isZero() && y.lte(0)) fail("domain")
      const result = x.pow(y)
      if (!x.isZero() && result.isZero()) fail("range")
      return check(result)
    }
    return x
  }
  function product() {
    let x = power()
    while (true) {
      if (eat("*")) x = check(x.mul(power()))
      else if (eat("/")) {
        const divisor = power()
        if (divisor.isZero()) fail("zero")
        x = check(x.div(divisor))
      } else return x
    }
  }
  function sum() {
    let x = product()
    while (true) {
      if (eat("+")) x = check(x.add(product()))
      else if (eat("-")) x = check(x.sub(product()))
      else return x
    }
  }
  const value = sum()
  if (pos !== tokens.length) fail("syntax")
  return value
}
export function calculate(input: string, degrees: boolean, answer?: Decimal) {
  try {
    const value = parse(input, degrees, answer)
    return { value, display: value.toSignificantDigits(15).toString() } as const
  } catch (err) {
    return {
      error: typeof err === "string" ? (err as Failure) : ("range" as const),
    }
  }
}
