/// <reference lib="es2023.intl" />
import Decimal from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"
const D = Decimal.clone({ precision: 200 })
export const unknowns = ["v", "u", "f"] as const
export type Unknown = (typeof unknowns)[number]
export const units = { mm: 1, cm: 10, m: 1000 }
export type Unit = keyof typeof units
export type Field = Unknown | "height"
export type Inputs = Record<Field, string>
export function initial(lang: string, example: boolean): Inputs {
  const num = (n: number) => (example ? n.toLocaleString(lang) : "")
  return { f: num(10), u: num(30), v: num(15), height: num(4) }
}
export function format(n: Decimal, lang: string) {
  return new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumSignificantDigits: 8,
  }).format(n.toFixed() as `${number}`)
}
// Do not round a distance to the focal point when reusing it as an input.
export function editable(n: Decimal, lang: string) {
  const separator = new Intl.NumberFormat(lang)
    .formatToParts(1.1)
    .find((p) => p.type === "decimal")!.value
  return n.toFixed().replace(".", separator)
}
function parse(text: string, lang: string) {
  const raw = text
    .trim()
    .replace(/[０-９．，－]/g, (c) => c.normalize("NFKC"))
    .replace("−", "-")
  if (!raw || raw.length > 160 || /e/i.test(raw)) return
  const parsed = parseDecimalText(
    lang === "ar" ? raw.replace(".", "٫") : raw,
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind === "valid") return new D(parsed.value)
  return
}
export function changeUnit(inputs: Inputs, from: Unit, to: Unit, lang: string) {
  const next = { ...inputs }
  for (const key of Object.keys(inputs) as Field[]) {
    const n = parse(inputs[key], lang)
    if (n) next[key] = editable(n.times(units[from]).div(units[to]), lang)
  }
  return next
}
export function calculate(inputs: Inputs, unknown: Unknown, lang: string) {
  const errors: Partial<Record<Field, "positive" | "nonzero">> = {}
  function read(k: Field) {
    if (k === unknown || !inputs[k].trim()) return
    const n = parse(inputs[k], lang)
    const positive = k === "u" || k === "height"
    if (n && !n.isZero() && (!positive || n.gt(0))) return n
    errors[k] = positive ? "positive" : "nonzero"
    return
  }
  let f = read("f"),
    u = read("u"),
    v = read("v")
  const height = read("height")

  if (f && u) {
    if (f.eq(u)) return { errors, special: "focus" as const }
    v = f.times(u).div(u.minus(f))
  } else if (f && v) {
    if (f.eq(v)) return { errors, special: "far" as const }
    u = f.times(v).div(v.minus(f))
    if (u.lt(0)) return { errors, special: "impossible" as const }
  } else if (u && v) {
    if (u.eq(v.neg())) return { errors, special: "power" as const }
    f = u.times(v).div(u.plus(v))
  } else return { errors, special: undefined }
  const mag = v.neg().div(u)
  return {
    errors,
    special: undefined,
    result: { u, v, f, mag, size: height && mag.times(height) },
  }
}
