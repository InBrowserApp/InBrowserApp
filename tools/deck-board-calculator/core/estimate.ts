/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

// Preserve ceiling boundaries and prices even for very small stock dimensions.
const D = Decimal.clone({ precision: 60 })
const mm = { m: 1000, ft: "304.8", mm: 1, in: "25.4" }
const long = ["m", "ft"] as const
const short = ["mm", "in"] as const
const units = {
  length: long,
  width: long,
  stock: long,
  face: short,
  gap: short,
}
export const dimensions = ["length", "width", "stock", "face", "gap"] as const
export type Dimension = (typeof dimensions)[number]
type Unit = keyof typeof mm
type Field = Dimension | "extra" | "price"
export type Input = Record<Dimension, { text: string; unit: Unit }> & {
  extra: string
  price: string
}
export const example: Input = {
  length: { text: "4", unit: "m" },
  width: { text: "3", unit: "m" },
  stock: { text: "4", unit: "m" },
  face: { text: "140", unit: "mm" },
  gap: { text: "5", unit: "mm" },
  extra: "10",
  price: "",
}

export function calculate(input: Input, lang: string) {
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 20,
  })
  const local = (n: Decimal) => format.format(n.toFixed() as `${number}`)
  const invalid: Field[] = []
  function read(key: Field) {
    const value = input[key]
    const raw = typeof value === "string" ? value : value.text
    if (!raw.trim()) return
    const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
    if (
      parsed.kind === "valid" &&
      /^\d{1,6}(?:\.\d{0,6})?$/.test(parsed.value)
    ) {
      const n = new D(parsed.value)
      if (typeof value === "string") return n
      if (key === "gap" || n.gt(0)) return n.times(mm[value.unit])
    }
    invalid.push(key)
    return
  }
  const measures = {
    length: read("length"),
    width: read("width"),
    stock: read("stock"),
    face: read("face"),
    gap: read("gap"),
  }
  const { length, width, stock, face, gap } = measures
  const extra = read("extra")
  const price = read("price")
  function converted(amount: Decimal, unit: Unit) {
    const n = amount.div(mm[unit])
    return n.lt("0.01") ? n.toSignificantDigits(5) : n.toDecimalPlaces(6)
  }
  function reading(key: Dimension) {
    const amount = measures[key]
    const [metric, imperial] = units[key]
    const other = input[key].unit === metric ? imperial : metric
    const display = amount && converted(amount, other)
    const approximate = !!(
      amount &&
      display &&
      !display.times(mm[other]).eq(amount)
    )
    return {
      approximate,
      exact:
        amount && approximate && other === metric
          ? local(amount.div(mm[metric])) + " " + metric
          : undefined,
      fields: units[key].map((unit) => ({
        unit,
        text:
          unit === input[key].unit
            ? input[key].text
            : display
              ? local(display)
              : "",
      })),
    }
  }
  const wide = !!(face && gap?.gte(face))
  const state = { invalid, wide, reading }
  if (
    !length ||
    !width ||
    !face ||
    !stock ||
    !gap ||
    !extra ||
    invalid.length ||
    wide
  )
    return { ...state, plans: undefined }
  const pitch = face.plus(gap)
  const plan = (run: Decimal, span: Decimal) => {
    const rows = span.plus(gap).div(pitch).ceil()
    // Only interior gaps consume width. Split the remaining face between the edges.
    const edge = rows.eq(1)
      ? span
      : span.minus(gap).minus(rows.minus(2).times(pitch)).div(2)
    const total = rows.times(run)
    const pieces = run.div(stock).ceil()
    const base = rows.times(pieces)
    const spares = base.times(extra).div(100).ceil()
    const order = base.plus(spares)
    const pair = (amount: Decimal, pairUnits: readonly Unit[]) =>
      pairUnits.map(
        (unit) =>
          local(
            unit === "m" || unit === "mm"
              ? amount.div(mm[unit])
              : converted(amount, unit)
          ) +
          " " +
          unit
      )
    return {
      // Beyond this density individual boards no longer fit the thumbnail.
      strips: rows.lte(48)
        ? Array.from({ length: rows.toNumber() }, (_, i) => {
            const outer = i === 0 || i === rows.toNumber() - 1
            const offset =
              i === 0
                ? 0
                : edge
                    .plus(gap)
                    .plus(pitch.times(i - 1))
                    .div(span)
                    .toNumber()
            return {
              offset,
              width: (outer ? edge : face).div(span).toNumber(),
              outer,
            }
          })
        : undefined,
      order: local(order),
      cost: price && local(price.times(order).toDecimalPlaces(2)),
      rows: local(rows),
      edge: pair(edge, short),
      run: pair(run, long),
      total: pair(total, long),
      minimum: local(total.div(stock).ceil()),
      pieces: local(pieces),
      base: local(base),
      spares: local(spares),
      joints: pieces.gt(1),
    }
  }
  return {
    ...state,
    plans: [plan(length, width), plan(width, length)] as const,
  }
}
