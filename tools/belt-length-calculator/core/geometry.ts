import { parseDecimalText } from "@workspace/localized-number"

export const minInput = 1e-6
export const maxInput = 1e9
export type Unit = "mm" | "in"
export type Target = "length" | "distance"
type Field = "a" | "b" | Target
export type Inputs = Record<Field, { text: string; unit: Unit }>

export function example(clear = false): Inputs {
  const mm = (text: string) => ({
    text: clear ? "" : text,
    unit: "mm" as const,
  })
  return { a: mm("100"), b: mm("200"), distance: mm("400"), length: mm("1300") }
}

function layout(r: number, s: number, distance: number) {
  const k = (r - s) / distance
  const angle = Math.asin(k)
  const cos = Math.cos(angle)
  const span = distance * cos
  const wrapA = Math.PI + 2 * angle
  const wrapB = Math.PI - 2 * angle
  return {
    r,
    s,
    k,
    cos,
    distance,
    span,
    wrapA: (wrapA * 180) / Math.PI,
    wrapB: (wrapB * 180) / Math.PI,
    length: 2 * span + r * wrapA + s * wrapB,
  }
}

export function calculate(
  input: Inputs,
  target: Target,
  unit: Unit,
  lang: string
) {
  const display = {} as Partial<Record<Field, string>>
  const errors: Partial<Record<Field, "positive" | "overlap" | "short">> = {}
  function read(key: Field) {
    const { text, unit: source } = input[key]
    display[key] = text
    const raw = text.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!raw) return NaN
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    const n = parsed.kind === "valid" ? Number(parsed.value) : NaN
    if (!(n >= minInput && n <= maxInput)) {
      errors[key] = "positive"
      return NaN
    }
    if (source === unit) return n
    const value = source === "mm" ? n / 25.4 : n * 25.4
    display[key] = value.toLocaleString(lang, {
      useGrouping: false,
      maximumSignificantDigits: 10,
    })
    return value
  }
  const r = read("a") / 2
  const s = read("b") / 2
  const known = read(target === "length" ? "distance" : "length")
  let result
  if (r && s && known) {
    let low = r + s
    if (target === "length") {
      if (known <= low * (1 + 4 * Number.EPSILON)) errors.distance = "overlap"
      else result = layout(r, s, known)
    } else if (known <= layout(r, s, low).length * (1 + 4 * Number.EPSILON))
      errors.length = "short"
    else {
      // Length increases with spacing, and the loop exceeds twice the spacing.
      let high = known / 2
      for (let i = 0; i < 60; i++) {
        const mid = (low + high) / 2
        if (layout(r, s, mid).length < known) low = mid
        else high = mid
      }
      result = layout(r, s, high)
    }
  }
  return { display, errors, result }
}
