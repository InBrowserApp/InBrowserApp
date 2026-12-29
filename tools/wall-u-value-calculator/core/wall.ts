/// <reference lib="es2023.intl" />
import { readCell } from "@workspace/localized-number/cells"
import Decimal from "decimal.js"

// Keep guard digits for repeating resistances and their reciprocal.
const Value = Decimal.clone({ precision: 40 })

export type Layer = { id: number; thickness: string; conductivity: string }
export function example(lang: string) {
  return [
    { id: 0, thickness: "100", conductivity: (0.04).toLocaleString(lang) },
    { id: 1, thickness: "200", conductivity: "1" },
  ]
}

export function calculate(layers: Layer[], lang: string) {
  const fmt = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 6,
    useGrouping: false,
  })
  const format = (n: Decimal) =>
    fmt.format(n.toSignificantDigits(30).toFixed() as `${number}`)
  function read(value: string): {
    value?: Decimal
    error?: "positive" | "tooLong"
  } {
    const text = value.trim()
    if (!text) return {}
    if (text.length > 24) return { error: "tooLong" }
    // Accept product-sheet decimals, leaving possible grouping (1,234) to the locale.
    const normalized = text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const fraction = /^(\d*)[.,](\d+)$/.exec(normalized)
    const raw =
      fraction &&
      (!fraction[1] || fraction[1] === "0" || fraction[2]!.length !== 3)
        ? normalized.replace(",", ".")
        : readCell(normalized, lang)
    const n = raw && new Value(raw)
    return n && n.gt(0) ? { value: n } : { error: "positive" }
  }
  const inside = new Value("0.13"),
    outside = new Value("0.04")
  let total = inside.plus(outside)
  const rows = layers.map((layer) => {
    const d = read(layer.thickness),
      k = read(layer.conductivity)
    const r = d.value && k.value && d.value.div(1000).div(k.value)
    if (r) total = total.plus(r)
    return {
      thickness: d.error,
      conductivity: k.error,
      r: r && format(r),
    }
  })
  return {
    rows,
    inside: format(inside),
    outside: format(outside),
    result: rows.every((row) => row.r)
      ? { total: format(total), u: format(new Value(1).div(total)) }
      : undefined,
  }
}
