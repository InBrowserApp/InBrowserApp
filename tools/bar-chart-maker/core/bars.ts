import { parseDecimalText } from "@workspace/localized-number"

export type Order = "original" | "descending" | "ascending"

export function analyze(
  text: string,
  title: string,
  lang: string,
  order: Order = "original"
) {
  if (text.length > 5000 || Array.from(title).length > 45)
    return { kind: "limit" } as const
  const data: { label: string; value: number }[] = []
  for (const [index, line] of text.split(/\r\n?|\n/).entries()) {
    if (!line.trim()) continue
    const [label, amount = "", ...extras] = line
      .split(line.includes("\t") ? "\t" : /[:：]/)
      .map((s) => s.trim())
    if (data.length >= 20 || Array.from(label!).length > 30)
      return { kind: "limit" } as const
    const n = parseDecimalText(amount, lang, { allowGrouping: false })
    if (
      !label ||
      extras.length ||
      n.kind !== "valid" ||
      !/^[-+]?\d{1,10}(?:\.\d{0,4})?$/.test(n.value)
    )
      return { kind: "invalid", line: index + 1 } as const
    data.push({ label, value: Number(n.value) || 0 })
  }
  if (!data.length) return { kind: "empty" } as const
  if (order !== "original")
    data.sort((a, b) =>
      order === "ascending" ? a.value - b.value : b.value - a.value
    )
  const format = new Intl.NumberFormat(lang, {
    maximumFractionDigits: 4,
    useGrouping: false,
  })
  const values = data.map((row) => row.value)
  const min = Math.min(0, ...values)
  const range = Math.max(0, ...values) - min || 1
  const rows = data.map(({ label, value }) => ({
    label,
    amount: format.format(value),
    ratio: value / range,
  }))
  return { kind: "valid", zero: Math.abs(min) / range, rows } as const
}
export type Chart = Extract<ReturnType<typeof analyze>, { kind: "valid" }>
