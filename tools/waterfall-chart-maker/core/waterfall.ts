/// <reference lib="es2023.intl" />
import { parseDecimalText } from "@workspace/localized-number"
import { Decimal } from "decimal.js"

type Entry = { label: string; from: Decimal; to: Decimal; change?: Decimal }

export function analyze(
  text: string,
  title: string,
  lang: string,
  totalLabel: string
) {
  if (title.length > 90 || Array.from(title).length > 45)
    return { kind: "limit", field: "title" } as const
  if (text.length > 5000) return { kind: "limit", field: "data" } as const
  const entries: Entry[] = []
  const zero = new Decimal(0)
  let balance = zero
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    const [label, amount = "", ...extra] = line
      .split(line.includes("\t") ? "\t" : /[:：]/)
      .map((s) => s.trim())
    if (entries.length === 16 || Array.from(label!).length > 30)
      return { kind: "limit", field: "data" } as const
    const error = { kind: "invalid", line: index + 1 } as const
    if (!label || extra.length) return error
    if (amount === "=" && entries.length) {
      entries.push({ label, from: zero, to: balance })
      continue
    }
    const parsed = parseDecimalText(amount.replace("−", "-"), lang, {
      allowGrouping: false,
    })
    if (
      parsed.kind !== "valid" ||
      !/^[+-]?\d{1,12}(?:\.\d{0,4})?$/.test(parsed.value)
    )
      return error
    const value = new Decimal(parsed.value)
    const from = balance
    balance = balance.plus(value)
    entries.push({
      label,
      from,
      to: balance,
      change: entries.length ? value : undefined,
    })
  }
  if (!entries.some((row) => row.change !== undefined))
    return { kind: "empty" } as const
  if (entries.at(-1)!.change !== undefined)
    entries.push({ label: totalLabel, from: zero, to: balance })
  const amounts = entries.map((e) => e.to)
  const min = Decimal.min(zero, ...amounts)
  const max = Decimal.max(zero, ...amounts)
  const span = max.minus(min)
  const ratio = (v: Decimal) =>
    span.isZero() ? 0.5 : v.minus(min).div(span).toNumber()
  const options = { useGrouping: false, maximumFractionDigits: 4 } as const
  const format = new Intl.NumberFormat(lang, options)
  const signed = new Intl.NumberFormat(lang, {
    ...options,
    signDisplay: "exceptZero",
  })
  const number = (v: Decimal) => format.format(v.toFixed() as `${number}`)
  const rows = entries.map(({ label, from, to, change }) => ({
    label,
    from: ratio(from),
    to: ratio(to),
    balance: number(to),
    change: change && signed.format(change.toFixed() as `${number}`),
    direction: to.comparedTo(from),
  }))
  return {
    kind: "valid",
    rows,
    total: number(balance),
    zero: ratio(zero),
  } as const
}

export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
