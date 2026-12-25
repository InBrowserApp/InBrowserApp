/// <reference lib="es2023.intl" />
import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

export const lengths = ["in", "cm", "mm"] as const
export type Length = (typeof lengths)[number]
export type Dimension = { text: string; unit: Length | "px" }
export type Size = { width: Dimension; height: Dimension }

// Convert through millimetres. Keep products exact until the final division.
const D = Decimal.clone({ precision: 60 })
const mm = { in: "25.4", cm: "10", mm: "1" }

function read(text: string, lang: string, whole = false) {
  const raw = text.trim()
  if (!raw) return
  const parsed = /[eE]/.test(raw)
    ? null
    : parseDecimalText(raw, lang, { allowGrouping: false })
  if (parsed?.kind !== "valid" || parsed.value.replace(/\D/g, "").length > 12)
    return null
  const value = new D(parsed.value)
  return value.gt(0) && (!whole || value.isInteger()) ? value : null
}
export function display(
  { text, unit }: Dimension,
  target: Dimension["unit"],
  lang: string
) {
  if (unit === target || unit === "px" || target === "px") return text
  const value = read(text, lang)
  if (!value) return text
  return new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 10,
    useGrouping: false,
  }).format(value.times(mm[unit]).div(mm[target]).toFixed() as `${number}`)
}
export function calculate(size: Size, ppi: string, lang: string) {
  const { width, height } = size
  const pixels = width.unit === "px"
  const x = read(width.text, lang, pixels)
  const y = read(height.text, lang, pixels)
  const resolution = read(ppi, lang)
  const errors = {
    width: x === null,
    height: y === null,
    resolution: resolution === null,
  }
  if (!x || !y || !resolution) return { errors }

  const normal = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 3,
    useGrouping: false,
  })
  const small = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 4,
    useGrouping: false,
  })
  function format(n: Decimal) {
    return (n.lt(0.01) ? small : normal).format(n.toFixed() as `${number}`)
  }
  function pair(a: Decimal, b: Decimal, unit: string) {
    return format(a) + " × " + format(b) + " " + unit
  }
  if (width.unit === "px" || height.unit === "px") {
    const sizes = lengths.map((unit) =>
      pair(
        x.times(mm.in).div(resolution.times(mm[unit])),
        y.times(mm.in).div(resolution.times(mm[unit])),
        unit
      )
    )
    return { errors, sizes }
  }
  const w = x.times(mm[width.unit]).times(resolution).div(mm.in)
  const h = y.times(mm[height.unit]).times(resolution).div(mm.in)
  const minimum = pair(w.ceil(), h.ceil(), "px")
  const nearest = pair(w.round(), h.round(), "px")
  return {
    errors,
    minimum,
    nearest:
      w.gte(0.5) && h.gte(0.5) && nearest !== minimum ? nearest : undefined,
  }
}
