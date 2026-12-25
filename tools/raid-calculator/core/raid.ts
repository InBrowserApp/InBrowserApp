import { parseDecimalText } from "@workspace/localized-number"

function read(text: string, lang: string, exponent: number) {
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    /e/i.test(parsed.value) ||
    parsed.value.length > 14
  )
    return NaN
  // Shift decimal TB to GB before converting to a number (e.g. 1.001 TB).
  return Number(parsed.value + "e" + exponent)
}

export function calculate(
  count: string,
  size: string,
  unit: string,
  lang: string
) {
  const n = read(count, lang, 0)
  const gb = read(size, lang, unit === "TB" ? 3 : 0)
  const badCount = !Number.isInteger(n) || n < 2 || n > 1024
  const badSize = !Number.isInteger(gb) || gb < 1 || gb > 1_000_000
  if (badCount || badSize)
    return {
      countError: badCount && !!count.trim(),
      sizeError: badSize && !!size.trim(),
    }
  const raw = n * gb
  function layout(level: number, usable: number, failures: number) {
    return { level, usable, failures, efficiency: usable / raw }
  }
  return {
    raw,
    rows: [
      layout(0, raw, 0),
      layout(1, gb, n - 1),
      n < 3
        ? { level: 5, reason: "minimum3" as const }
        : layout(5, (n - 1) * gb, 1),
      n < 4
        ? { level: 6, reason: "minimum4" as const }
        : layout(6, (n - 2) * gb, 2),
      n < 4 || n % 2 !== 0
        ? { level: 10, reason: "pairs" as const }
        : layout(10, raw / 2, 1),
    ],
  }
}
