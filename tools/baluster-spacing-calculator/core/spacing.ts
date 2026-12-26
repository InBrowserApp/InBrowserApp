/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const D = Decimal.clone({ precision: 40 })
const mmPerInch = "25.4"
export const keys = ["opening", "width", "limit"] as const
export type Field = (typeof keys)[number]
export type Unit = "mm" | "in"
type Reading = { unit: Unit; text: string }
type Input = Record<Field, Reading> & { count: string }

export const example: Input = {
  opening: { unit: "mm", text: "1500" },
  width: { unit: "mm", text: "40" },
  limit: { unit: "mm", text: "100" },
  count: "",
}

function length({ text, unit }: Reading, lang: string) {
  const value = text.trim().replaceAll("⁄", "/")
  if (!value || value.length > 24) return
  if (unit === "in" && value.includes("/")) {
    const normalized = value.replace(/\p{Nd}+/gu, (digits) => {
      const part = parseDecimalText(digits, lang, { allowGrouping: false })
      return part.kind === "valid" ? part.value : digits
    })
    const match = /^(?:(\d{1,6})\s+)?(\d{1,2})\/(2|4|8|16|32|64)$/.exec(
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
    opening: length(input.opening, lang),
    width: length(input.width, lang),
    limit: length(input.limit, lang),
  }
  function value(key: Field, unit: Unit) {
    if (input[key].unit === unit) return input[key].text
    const n = mm[key]
    if (!n) return ""
    return local(fixed(unit === "in" ? n.div(mmPerInch) : n, 6))
  }
  const invalid = keys.filter((k) => input[k].text.trim() && !mm[k])
  const raw = input.count.trim()
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  const count =
    parsed.kind === "valid" && /^\d{1,3}$/.test(parsed.value)
      ? Number(parsed.value)
      : 0
  const range = !!raw && (count < 1 || count > 200)
  const state = { value, invalid, range }
  const { opening, width, limit } = mm
  if (!opening || !width || !limit || range)
    return { ...state, kind: "empty" } as const
  // The strict gap condition is n + 1 > (opening + width) / (width + limit).
  const span = opening.plus(width)
  const n = count || Math.max(1, span.divToInt(width.plus(limit)).toNumber())
  if (n > 200) return { ...state, kind: "many" } as const
  const free = opening.minus(width.times(n))
  if (free.lte(0)) return { ...state, kind: "fit" } as const
  const gaps = n + 1
  const outside = free.gte(limit.times(gaps))
  const gap = free.div(gaps)
  const pair = (amount: Decimal) => [
    local(fixed(amount, 4)),
    local(fixed(amount.div(mmPerInch), 5)),
  ]
  const halfWidth = width.div(2)
  const rows = Array.from({ length: n }, (_, i) => {
    // Use the left post as the datum, avoiding any accumulation of rounded marks.
    const edge = free.plus(span.times(i)).div(gaps)
    const center = edge.plus(halfWidth)
    const raw = [
      String(i + 1),
      fixed(edge, 4),
      fixed(center, 4),
      fixed(edge.div(mmPerInch), 5),
      fixed(center.div(mmPerInch), 5),
    ]
    return { raw, cells: raw.map(local), offset: edge.div(opening).toNumber() }
  })
  return {
    ...state,
    kind: "valid",
    rows,
    outside,
    amount: local(String(n)),
    gap: pair(gap),
    pitch: pair(gap.plus(width)),
    ratio: width.div(opening).toNumber(),
  } as const
}
