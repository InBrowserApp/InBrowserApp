import {
  addFractions as add,
  subtractFractions as sub,
  multiplyFractions as mul,
  formatFraction,
  parseFraction,
  type Fraction,
} from "@workspace/fraction-math"

export function component(value: string, lang: string) {
  if (value.length > 40) return "invalid"
  const parsed = parseFraction(value, lang)
  if (parsed.kind === "empty") return null
  return parsed.kind === "valid" ? parsed.value : "invalid"
}
function number(f: Fraction) {
  return Number(f.numerator) / Number(f.denominator)
}
function tuple(v: Fraction[]) {
  return "(" + v.map(formatFraction).join(", ") + ")"
}

export function solve(values: ReturnType<typeof component>[], lang: string) {
  if (!values.every((v): v is Fraction => !!v && v !== "invalid")) return null
  const n = values.length / 2
  const a = values.slice(0, n),
    b = values.slice(n)
  const minor = (i: number, j: number) =>
    sub(mul(a[i]!, b[j]!), mul(a[j]!, b[i]!))
  const z = minor(0, 1)
  const cross = n === 2 ? [z] : [minor(1, 2), minor(2, 0), z]
  const dot = a.map((x, i) => mul(x, b[i]!)).reduce(add)
  const sum = a.map((x, i) => add(x, b[i]!))
  const diff = a.map((x, i) => sub(x, b[i]!))
  const u = a.map(number),
    v = b.map(number)
  const lengthA = Math.hypot(...u),
    lengthB = Math.hypot(...v)
  function display(x: number) {
    return x.toLocaleString(lang, {
      maximumSignificantDigits: 10,
      useGrouping: false,
      notation: x !== 0 && (x < 1e-6 || x >= 1e12) ? "scientific" : "standard",
    })
  }
  // atan2 preserves small angles without subtracting nearly equal floating-point values.
  const radians = Math.atan2(Math.hypot(...cross.map(number)), number(dot))
  return {
    dot: formatFraction(dot),
    product: n === 2 ? formatFraction(z) : tuple(cross),
    angle:
      lengthA && lengthB
        ? display((radians * 180) / Math.PI) +
          "° · " +
          display(radians) +
          " rad"
        : null,
    lengthA: display(lengthA),
    lengthB: display(lengthB),
    sum: tuple(sum),
    difference: tuple(diff),
    inputs: `A = ${tuple(a)}, B = ${tuple(b)}`,
    vectors: [
      { components: u, length: lengthA },
      { components: v, length: lengthB },
    ],
  }
}
