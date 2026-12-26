import { parseDecimalText } from "@workspace/localized-number"

// Index zero represents the minimum sum (one on every die).
export function distribution(count: number, sides: number) {
  let ways = [1n]
  for (let die = 0; die < count; die++) {
    let window = 0n
    const previous = ways
    // Each possible face contributes one adjacent entry of the old distribution.
    ways = Array.from({ length: previous.length + sides - 1 }, (_, i) => {
      window += (previous[i] ?? 0n) - (previous[i - sides] ?? 0n)
      return window
    })
  }
  return { ways, total: BigInt(sides) ** BigInt(count), minimum: count }
}
export function odds(
  dice: ReturnType<typeof distribution>,
  raw: string,
  lang: string
) {
  const parsed = parseDecimalText(raw, lang)
  if (parsed.kind !== "valid" || !/^\d+$/.test(parsed.value)) return
  const target = Number(parsed.value)
  if (target > 9999) return
  const index = target - dice.minimum
  const exact = dice.ways[index] ?? 0n
  const below = dice.ways
    .slice(0, Math.max(0, index))
    .reduce((a, b) => a + b, 0n)
  return { target, exact, atLeast: dice.total - below, atMost: below + exact }
}

export function percentageFormatter(total: bigint, lang: string) {
  const percent = new Intl.NumberFormat(lang, {
    style: "percent",
    maximumFractionDigits: 2,
  })
  return (n: bigint) => {
    if (n > 0n && n * 10000n < total) return "< " + percent.format(0.0001)
    if (n < total && (total - n) * 10000n < total)
      return "> " + percent.format(0.9999)
    // Round to hundredths of a percent before converting large counts to Number.
    const units = (n * 20000n + total) / (2n * total)
    return percent.format(Number(units) / 10000)
  }
}
