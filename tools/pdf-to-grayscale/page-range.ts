import { parseNumber } from "@workspace/localized-number"

function pageNumber(value: string, locale: string) {
  const parsed = parseNumber(value, locale)
  return parsed.kind === "valid" ? parsed.value : NaN
}

export function parseRange(
  raw: string,
  total: number,
  locale: string
): number[] | null
export function parseRange(
  raw: string,
  total: number,
  locale: string,
  limit: number
): number[] | null | "tooMany"
export function parseRange(
  raw: string,
  total: number,
  locale: string,
  limit = Infinity
) {
  const input = raw.normalize("NFKC").trim()
  if (!input) return []

  const result = new Set<number>()
  for (const segment of input.split(/[,،、]/u)) {
    const match =
      /^(\p{Decimal_Number}+)(?:\s*[-–—−]\s*(\p{Decimal_Number}+))?$/u.exec(
        segment.trim()
      )
    if (!match) return null

    const start = pageNumber(match[1]!, locale)
    const end = match[2] ? pageNumber(match[2], locale) : start
    if (
      !Number.isSafeInteger(start) ||
      !Number.isSafeInteger(end) ||
      start < 1 ||
      end < start ||
      end > total
    ) {
      return null
    }
    for (let page = start; page <= end; page++) {
      result.add(page)
      if (result.size > limit) return "tooMany"
    }
  }

  return [...result].sort((a, b) => a - b)
}
