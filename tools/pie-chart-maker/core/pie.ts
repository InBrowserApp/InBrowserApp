/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

const colors = [
  "#1d4ed8",
  "#0f766e",
  "#b45309",
  "#7e22ce",
  "#be123c",
  "#0369a1",
  "#4d7c0f",
  "#9f1239",
  "#4338ca",
  "#854d0e",
]

export function analyze(text: string, title: string, lang: string) {
  if (text.length > 5000 || Array.from(title).length > 45)
    return { kind: "limit" } as const
  const data: { label: string; value: Decimal }[] = []
  let total = new Decimal(0)
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    const [label, amount, ...extras] = line
      .split(line.includes("\t") ? "\t" : /[:：]/)
      .map((s) => s.trim())
    if (data.length >= colors.length || Array.from(label!).length > 30)
      return { kind: "limit" } as const
    const n = parseDecimalText(amount ?? "", lang, { allowGrouping: false })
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
  let cumulative = new Decimal(0)
  const rows = data.map(({ label, value }, index) => {
    const start = cumulative.div(total).toNumber()
    cumulative = cumulative.plus(value)
    const fraction = value.div(total)
    const share =
      fraction.gt(0) && fraction.lt("0.001")
        ? "<" + percent.format(0.001)
        : fraction.lt(1) && fraction.gt(".999")
          ? ">" + percent.format(0.999)
          : percent.format(fraction.toNumber())
    return {
      label,
      amount: number(value),
      share,
      start,
      ratio: fraction.toNumber(),
      color: colors[index]!,
    }
  })
  return { kind: "valid", total: number(total), rows } as const
}
export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
