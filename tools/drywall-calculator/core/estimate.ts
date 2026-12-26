/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const blank = {
  length: "",
  width: "",
  height: "",
  openings: "",
  area: "",
  sheetWidth: "",
  sheetLength: "",
  waste: "",
  price: "",
  ceiling: false,
}
export type Plan = typeof blank
export type Field = Exclude<keyof Plan, "ceiling">

const sizes = {
  japan: [
    [0.91, 1.82],
    [0.91, 2.42],
    [0.91, 2.73],
  ],
  m: [
    [1.2, 2.4],
    [1.2, 2.5],
    [1.2, 3],
  ],
  ft: [
    [4, 8],
    [4, 10],
    [4, 12],
  ],
} as const

export function sheetSizes(unit: "m" | "ft", lang: string) {
  return unit === "m" && lang === "ja" ? sizes.japan : sizes[unit]
}

type ErrorKey = "invalid" | "positive" | "nonnegative" | "tooLarge"

// Keep decimal products exact through the final whole-sheet threshold.
const D = Decimal.clone({ precision: 96 })

export function isOptional(field: Field) {
  return field === "openings" || field === "waste" || field === "price"
}

export function estimate(plan: Plan, room: boolean, lang: string) {
  const errors: Partial<Record<Field, ErrorKey>> = {}
  function read(key: Field) {
    const text = plan[key]
      .replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    const optional = isOptional(key)
    if (!text) return optional && key !== "price" ? new D(0) : undefined
    const parsed = parseDecimalText(
      key === "waste" ? text.replace(/^[%٪]|[%٪]$/, "") : text,
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (
      parsed.kind !== "valid" ||
      /[eE]/.test(text) ||
      text.replace(/\P{Nd}/gu, "").length > 12
    ) {
      errors[key] = "invalid"
      return
    }
    const value = new D(parsed.value)
    if (optional ? value.lt(0) : value.lte(0)) {
      errors[key] = optional ? "nonnegative" : "positive"
      return
    }
    return value
  }
  const width = read("sheetWidth"),
    length = read("sheetLength")
  const waste = read("waste"),
    price = read("price")
  let walls, ceiling, net
  if (room) {
    const a = read("length"),
      b = read("width"),
      h = read("height"),
      openings = read("openings")
    if (a && b && h && openings) {
      walls = a.plus(b).times(2).times(h)
      if (openings.gte(walls)) errors.openings = "tooLarge"
      else {
        if (plan.ceiling) ceiling = a.times(b)
        net = walls.minus(openings).plus(ceiling ?? 0)
      }
    }
  } else net = read("area")
  if (!net || !width || !length || !waste) return { errors }
  const target = net.times(waste.plus(100)).div(100)
  const coverage = width.times(length)
  const count = target.div(coverage).ceil()
  const format = new Intl.NumberFormat(lang, { maximumFractionDigits: 40 })
  const show = (n: Decimal) => format.format(n.toFixed() as `${number}`)
  return {
    errors,
    result: {
      count: show(count),
      size: show(width) + " × " + show(length),
      waste: waste.div(100).toNumber().toLocaleString(lang, {
        style: "percent",
        signDisplay: "never",
        maximumFractionDigits: 12,
      }),
      cost: price && show(count.times(price)),
      walls: walls && show(walls),
      ceilingArea: ceiling && show(ceiling),
      area: show(net),
      target: show(target),
      coverage: show(coverage),
      purchased: show(count.times(coverage)),
    },
  }
}
