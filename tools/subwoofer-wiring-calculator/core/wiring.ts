/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export const example = { count: 2, dual: true, rating: "4", minimum: "2" }
type Coil = "svc" | "coilSeries" | "coilParallel"
export type Layout = {
  coil: Coil
  connection: "one" | "series" | "parallel" | "pairs"
  columns: number
  rows: number
  load: string
  each: string
  low: boolean
}

export function calculate(
  { count, dual, rating, minimum }: typeof example,
  lang: string
) {
  const invalid = new Set<"rating" | "minimum">()
  function read(field: "rating" | "minimum", text: string) {
    const raw = text.trim()
    if (!raw) return
    const parsed =
      raw.length <= 12 && !/[eE]/.test(raw)
        ? parseDecimalText(raw, lang, { allowGrouping: false })
        : null
    if (parsed?.kind === "valid") {
      const value = new Decimal(parsed.value)
      if (value.gt(0)) return value
    }
    invalid.add(field)
    return undefined
  }
  const ohms = read("rating", rating)
  const min = read("minimum", minimum)
  const layouts: Layout[] = []
  if (!ohms || invalid.size) return { invalid, layouts }

  const format = new Intl.NumberFormat(lang, { maximumSignificantDigits: 8 })
  function display(n: Decimal) {
    const rounded = n.toSignificantDigits(8)
    return (
      (rounded.eq(n) ? "" : "≈ ") +
      format.format(rounded.toFixed() as `${number}`) +
      " Ω"
    )
  }

  const coils: Coil[] = dual ? ["coilSeries", "coilParallel"] : ["svc"]
  for (const coil of coils) {
    const each = ohms.times(
      coil === "svc" ? 1 : coil === "coilSeries" ? 2 : 0.5
    )
    const eachLabel = display(each)
    // Equal-length series strings share the same two amplifier terminals.
    for (let columns = 1; columns <= count; columns++) {
      if (count % columns) continue
      const rows = count / columns
      const branch = each.times(columns)
      layouts.push({
        coil,
        columns,
        rows,
        connection:
          count === 1
            ? "one"
            : columns === 1
              ? "parallel"
              : rows === 1
                ? "series"
                : "pairs",
        load: display(branch.div(rows)),
        each: eachLabel,
        low: !!min && branch.lt(min.times(rows)),
      })
    }
  }
  return { invalid, layouts }
}
