/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
const mmPerInch = "25.4"
export const keys = ["width", "height", "stile", "rail"] as const
export const counts = ["columns", "rows"] as const
export type Field = (typeof keys)[number]
export type Unit = "mm" | "in"
type Reading = { unit: Unit; text: string }
type Input = Record<Field, Reading> &
  Record<(typeof counts)[number], string> & { join: "horizontal" | "vertical" }
export const example: Input = {
  width: { unit: "mm", text: "3000" },
  height: { unit: "mm", text: "1200" },
  stile: { unit: "mm", text: "60" },
  rail: { unit: "mm", text: "80" },
  columns: "4",
  rows: "2",
  join: "horizontal",
}

const halfWidth = (text: string) =>
  text.replace(/[０-９．，／－]/g, (c) => c.normalize("NFKC"))

function length({ text, unit }: Reading, lang: string) {
  const raw = text.trim()
  if (!raw || raw.length > 24) return
  // Separate the whole number before expanding e.g. 2½ into 2 1/2.
  const value = halfWidth(raw)
    .replace(/[⅛¼⅜½⅝¾⅞]$/, (c) => " " + c.normalize("NFKC"))
    .trimStart()
    .replaceAll("⁄", "/")
  if (unit === "in" && value.includes("/")) {
    const normalized = value.replace(/\p{Nd}+/gu, (digits) => {
      const part = parseDecimalText(digits, lang, { allowGrouping: false })
      return part.kind === "valid" ? part.value : digits
    })
    const match = /^(?:(\d{1,6})(?:\s+|-))?(\d{1,2})\/(2|4|8|16|32|64)$/.exec(
      normalized
    )
    if (!match) return
    const numerator = Number(match[2]),
      denominator = Number(match[3])
    if (!numerator || numerator >= denominator) return
    return new D(match[1] ?? 0)
      .plus(new D(numerator).div(denominator))
      .times(mmPerInch)
  }
  const parsed = parseDecimalText(value, lang, { allowGrouping: false })
  if (parsed.kind !== "valid" || !/^\d{1,6}(?:\.\d{0,6})?$/.test(parsed.value))
    return
  const result = new D(parsed.value).times(unit === "in" ? mmPerInch : 1)
  return result.gt(0) ? result : undefined
}

function fixed(n: Decimal, digits: number) {
  return n.lt("0.01") ? n.toSignificantDigits(4).toFixed() : n.toFixed(digits)
}

export function calculate(input: Input, lang: string) {
  const format = new Intl.NumberFormat(lang, {
    useGrouping: false,
    maximumFractionDigits: 20,
  })
  const local = (text: string) => format.format(text as `${number}`)
  const mm = {
    height: length(input.height, lang),
    width: length(input.width, lang),
    stile: length(input.stile, lang),
    rail: length(input.rail, lang),
  }
  function value(key: Field, unit: Unit) {
    if (input[key].unit === unit) return input[key].text
    const n = mm[key]
    if (!n) return ""
    return local(fixed(unit === "in" ? n.div(mmPerInch) : n, 6))
  }
  const invalid = keys.filter((k) => input[k].text.trim() && !mm[k])
  function count(raw: string) {
    const parsed = parseDecimalText(halfWidth(raw), lang, {
      allowGrouping: false,
    })
    if (parsed.kind !== "valid" || !/^\d{1,2}$/.test(parsed.value)) return 0
    const n = Number(parsed.value)
    return n <= 30 ? n : 0
  }
  const size = { columns: count(input.columns), rows: count(input.rows) }
  const range = counts.filter((k) => input[k].trim() && !size[k])
  const state = { value, invalid, range }
  const { width, height, stile, rail } = mm
  const { columns, rows } = size
  if (!width || !height || !stile || !rail || !columns || !rows)
    return { ...state, kind: "empty" } as const
  if (width.lte(stile.times(columns + 1)))
    return { ...state, kind: "narrow" } as const
  if (height.lte(rail.times(rows + 1)))
    return { ...state, kind: "short" } as const

  function measure(amount: Decimal) {
    const raw = [fixed(amount, 4), fixed(amount.div(mmPerInch), 5)]
    return { raw, mm: local(raw[0]!), inch: local(raw[1]!) }
  }

  function axis(span: Decimal, face: Decimal, n: number) {
    const available = span.minus(face.times(n + 1))
    const clear = available.div(n)
    // Mark from one datum so rounding cannot accumulate across the wall.
    const marks = Array.from({ length: n + 1 }, (_, i) => {
      const edge = span.minus(face).times(i).div(n)
      return {
        offset: edge.div(span).toNumber(),
        edge: measure(edge),
        center: measure(edge.plus(face.div(2))),
      }
    })
    return {
      clear,
      available,
      marks,
      thickness: face.div(span).toNumber(),
      gap: clear.div(span).toNumber(),
    }
  }
  const x = axis(width, stile, columns)
  const y = axis(height, rail, rows)
  const full = input.join === "horizontal"
  const rails = full ? rows + 1 : (rows + 1) * columns
  const stiles = full ? (columns + 1) * rows : columns + 1
  // Sum uninterrupted spans before dividing them into individual cuts.
  const total = full
    ? width.times(rows + 1).plus(y.available.times(columns + 1))
    : height.times(columns + 1).plus(x.available.times(rows + 1))
  return {
    ...state,
    kind: "valid",
    x,
    y,
    full,
    ratio: width.div(height).toNumber(),
    openings: columns * rows,
    clearWidth: measure(x.clear),
    clearHeight: measure(y.clear),
    total: measure(total),
    cuts: [
      {
        part: "rails",
        qty: rails,
        face: measure(rail),
        length: measure(full ? width : x.clear),
      },
      {
        part: "stiles",
        qty: stiles,
        face: measure(stile),
        length: measure(full ? y.clear : height),
      },
    ],
  } as const
}

export type Plan = Extract<ReturnType<typeof calculate>, { kind: "valid" }>
