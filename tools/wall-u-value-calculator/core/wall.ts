/// <reference lib="es2023.intl" />
import { readCell } from "@workspace/localized-number/cells"
import Decimal from "decimal.js"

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
  const format = (n: Decimal) => fmt.format(n.toFixed() as `${number}`)
  function read(value: string) {
    const text = value.trim()
    if (!text) return
    // Product sheets often use 0.040 even in comma locales. Never guess at 1.234.
    const locale = /^0?\.\d+$/.test(text) ? "en" : lang
    const raw = text.length <= 24 && readCell(text, locale)
    const n = raw && new Decimal(raw)
    return n && n.gt(0) ? n : null
  }
  const inside = new Decimal("0.13"),
    outside = new Decimal("0.04")
  let total = inside.plus(outside)
  const rows = layers.map((layer) => {
    const d = read(layer.thickness),
      k = read(layer.conductivity)
    const r = d && k && d.div(1000).div(k)
    if (r) total = total.plus(r)
    return {
      thickness: d === null,
      conductivity: k === null,
      r: r && format(r),
    }
  })
  return {
    rows,
    inside: format(inside),
    outside: format(outside),
    result: rows.every((row) => row.r)
      ? { total: format(total), u: format(new Decimal(1).div(total)) }
      : undefined,
  }
}
