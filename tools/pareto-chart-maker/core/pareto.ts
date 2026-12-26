/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

export function analyze(text: string, title: string, lang: string) {
  if (title.length > 90 || Array.from(title).length > 45)
    return { kind: "limit", field: "title" } as const
  if (text.length > 5000) return { kind: "limit", field: "data" } as const
  const data: { label: string; value: Decimal }[] = []
  let total = new Decimal(0)
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    const [label, amount = "", ...extras] = line
      .split(line.includes("\t") ? "\t" : /[:：]/)
      .map((s) => s.trim())
    if (data.length >= 12 || Array.from(label!).length > 30)
      return { kind: "limit", field: "data" } as const
    const n = parseDecimalText(amount, lang, { allowGrouping: false })
    if (
      !label ||
      extras.length ||
      n.kind !== "valid" ||
      !/^\+?\d{1,12}(?:\.\d{0,4})?$/.test(n.value)
    )
      return { kind: "invalid", line: index + 1 } as const
    const value = new Decimal(n.value)
    data.push({ label, value })
    total = total.plus(value)
  }
  if (!data.length) return { kind: "empty" } as const
  if (total.isZero()) return { kind: "zero" } as const
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 4,
    useGrouping: false,
  })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 1,
  })
  const number = (d: Decimal) => format.format(d.toFixed() as `${number}`)
  data.sort((a, b) => b.value.comparedTo(a.value))
  const max = data[0]!.value
  const target = total.times("0.8")
  let cumulative = new Decimal(0)
  const rows = data.map(({ label, value }) => {
    cumulative = cumulative.plus(value)
    const ratio = cumulative.div(total).toNumber()
    const reached = cumulative.gte(target)
    const labelPercent = percent.format(ratio)
    const share =
      !reached && labelPercent === percent.format(0.8)
        ? "<" + labelPercent
        : cumulative.lt(total) && labelPercent === percent.format(1)
          ? ">" + percent.format(0.999)
          : labelPercent
    return {
      label,
      amount: number(value),
      height: value.div(max).toNumber(),
      cumulative: ratio,
      share,
      reached,
    }
  })
  return {
    kind: "valid",
    total: number(total),
    rows,
    threshold: rows.findIndex((row) => row.reached) + 1,
  } as const
}

export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
