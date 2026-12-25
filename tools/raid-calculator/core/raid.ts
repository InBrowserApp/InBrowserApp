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
  return {
    raw,
    rows: [
      { level: 0, usable: raw, failures: 0 },
      { level: 1, usable: gb, failures: n - 1 },
      {
        level: 5,
        usable: (n - 1) * gb,
        failures: 1,
        reason: n < 3 ? "minimum3" : undefined,
      },
      {
        level: 6,
        usable: (n - 2) * gb,
        failures: 2,
        reason: n < 4 ? "minimum4" : undefined,
      },
      {
        level: 10,
        usable: raw / 2,
        failures: 1,
        reason: n < 4 || n % 2 !== 0 ? "pairs" : undefined,
      },
    ],
  } as const
}
