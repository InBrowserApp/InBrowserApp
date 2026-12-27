import { Decimal } from "decimal.js"
import { parseDecimalText } from "@workspace/localized-number"

const D = Decimal.clone({ precision: 48 })
const pi = D.acos(-1)
const lengths = { mm: 0.1, cm: 1, m: 100, in: 2.54, ft: 30.48 }
export const ounces = { volume: 29.5735295625, weight: 28.349523125 }
export const units = {
  length: lengths,
  width: lengths,
  diameter: lengths,
  depth: lengths,
  volume: { mL: 1, L: 1000, "US fl oz": ounces.volume },
  weight: { g: 1, kg: 1000, oz: ounces.weight },
}
export const modes = ["rectangle", "round", "volume", "weight"] as const
export type Mode = (typeof modes)[number]
type Measurement = keyof typeof units
export type Field = Measurement | "extra" | "resin" | "hardener"
export const example = {
  mode: "rectangle" as Mode,
  values: {
    length: "40",
    width: "25",
    diameter: "10",
    depth: "3",
    extra: "0",
    volume: "",
    weight: "",
    resin: "2",
    hardener: "1",
  },
  selected: {
    length: "cm",
    width: "cm",
    diameter: "cm",
    depth: "mm",
    volume: "mL",
    weight: "g",
  },
}

export function calculate(
  { mode, values, selected }: typeof example,
  lang: string
) {
  const errors: Partial<Record<Field, "positive" | "range">> = {}
  function read(key: Field) {
    const text = values[key]
      .trim()
      .replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    if (!text) return key === "extra" ? new D(0) : undefined
    const parsed = parseDecimalText(text, lang, { allowGrouping: false })
    if (parsed.kind === "valid" && text.length <= 24 && !/e/i.test(text)) {
      const n = new D(parsed.value)
      if (key === "extra" ? n.gte(0) && n.lte(100) : n.gt(0)) return n
    }
    errors[key] = key === "extra" ? "range" : "positive"
    return undefined
  }
  function measurement(key: Measurement) {
    const factors: Record<string, number> = units[key]
    return read(key)?.mul(factors[selected[key]]!)
  }
  function area() {
    if (mode === "round") return measurement("diameter")?.div(2).pow(2).mul(pi)
    const l = measurement("length"),
      w = measurement("width")
    return l && w && l.mul(w)
  }
  const resin = read("resin"),
    hardener = read("hardener")
  let net: Decimal | undefined, total: Decimal | undefined
  if (mode === "volume" || mode === "weight") total = measurement(mode)
  else {
    const base = area(),
      depth = measurement("depth"),
      extra = read("extra")
    if (base && depth) net = base.mul(depth)
    if (net && extra) total = net.mul(extra.plus(100)).div(100)
  }
  if (!total || !resin || !hardener) return { errors, net, total }
  const parts = resin.plus(hardener)
  return {
    errors,
    net,
    total,
    split: {
      resin: total.mul(resin).div(parts),
      hardener: total.mul(hardener).div(parts),
    },
  }
}
