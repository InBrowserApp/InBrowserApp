import { parseDecimalText } from "@workspace/localized-number"

export type Mode = "raw" | "grouped"
export const examples = {
  raw: "0\n10\n10\n20\n60",
  grouped: "0;1\n10;2\n20;1\n60;1",
}

const valueScale = 1_000_000n

function decimal(raw: string, lang: string) {
  const parsed = parseDecimalText(raw, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    !/^\+?(?:\d{1,12}(?:\.\d{0,6})?|\.\d{1,6})$/.test(parsed.value)
  )
    return
  const [integer, fraction = ""] = parsed.value.replace(/^\+/, "").split(".")
  return BigInt(integer + fraction.padEnd(6, "0"))
}

export function units(value: bigint) {
  const digits = String(value).padStart(7, "0")
  const fraction = digits.slice(-6).replace(/0+$/, "")
  return digits.slice(0, -6) + (fraction ? "." + fraction : "")
}

export function analyze(text: string, mode: Mode, lang: string) {
  const limit = { kind: "limit" } as const
  if (text.length > 250_000) return limit
  const values = new Map<bigint, bigint>()
  let entries = 0
  for (const [index, source] of text.split(/\r\n?|\n/).entries()) {
    if (!source.trim()) continue
    const line = index + 1
    const cells = source.split(/[\t;；]/)
    let weight = 1n
    if (mode === "grouped") {
      const frequency = decimal(cells.pop()!, lang)
      if (
        cells.length !== 1 ||
        frequency === undefined ||
        frequency % valueScale ||
        frequency > 1_000_000_000n * valueScale
      )
        return { kind: "pair", line } as const
      weight = frequency / valueScale
    }
    for (const cell of cells) {
      if (++entries > 10_000) return limit
      const value = decimal(cell, lang)
      if (value === undefined) return { kind: "invalid", line } as const
      if (weight) values.set(value, (values.get(value) ?? 0n) + weight)
    }
  }
  if (!values.size) return { kind: "empty" } as const
  let count = 0n,
    total = 0n,
    area = 0n
  const points = [{ value: 0n, frequency: 0n, count, total }]
  for (const [value, frequency] of [...values].sort(([a], [b]) =>
    Number(a - b)
  )) {
    const prior = total
    count += frequency
    total += frequency * value
    // Twice the trapezoid area before normalizing the axes.
    area += frequency * (prior + total)
    points.push({ value, frequency, count, total })
  }
  if (!total) return { kind: "zero" } as const

  // Measure tenths of observations to interpolate boundaries exactly.
  let segment = 1,
    previous = 0n
  const deciles = Array.from({ length: 10 }, (_, i) => {
    const target = BigInt(i + 1) * count
    while (points[segment]!.count * 10n < target) segment++
    const lower = points[segment - 1]!
    const cumulative =
      lower.total * 10n + (target - lower.count * 10n) * points[segment]!.value
    const share = cumulative - previous
    previous = cumulative
    return { cumulative, share }
  })
  return {
    kind: "valid",
    points,
    deciles,
    total,
    count,
    gap: total * count - area,
  } as const
}
export type Result = Extract<ReturnType<typeof analyze>, { kind: "valid" }>

export function formatResult(result: Result, lang: string) {
  const { gap, count, total, deciles } = result
  const number = new Intl.NumberFormat(lang, { maximumFractionDigits: 6 })
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  function ratio(
    n: bigint,
    d: bigint,
    scale: bigint,
    format: (v: number) => string
  ) {
    const rounded = (2n * n * scale + d) / (2n * d)
    if (n > 0n && rounded === 0n) return "<" + format(1 / Number(scale))
    if (n < d && rounded === scale) return ">" + format(1 - 1 / Number(scale))
    return format(Number(rounded) / Number(scale))
  }
  const share = (value: bigint) =>
    ratio(value, 10n * total, 10000n, percent.format)
  return {
    coefficient: ratio(gap, total * count, 1000000n, number.format),
    index: ratio(gap, total * count, 1000000n, (v) => number.format(v * 100)),
    count: number.format(count),
    bottom: share(deciles[4]!.cumulative),
    top: share(deciles[9]!.share),
    rows: deciles.map(({ share: part, cumulative }, i) => ({
      range: percent.format(i / 10) + "–" + percent.format((i + 1) / 10),
      share: share(part),
      cumulative: share(cumulative),
    })),
  }
}
