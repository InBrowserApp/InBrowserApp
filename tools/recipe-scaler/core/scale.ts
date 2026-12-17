import {
  divideFractions,
  multiplyFractions,
  parseFraction,
  type Fraction,
} from "@workspace/fraction-math"

export const numberLimit = 30
export function quantity(text: string, lang: string) {
  if (text.length > numberLimit || /[-−－]/u.test(text)) return null
  // Separate the whole part before expanding 1½ into 1 1/2.
  const normalized = text
    .trim()
    .replace(/[¼½¾⅐-⅞]$/u, (d) => " " + d.normalize("NFKC"))
  const parsed = parseFraction(normalized, lang)
  return parsed.kind === "valid" && parsed.value.numerator > 0n
    ? parsed.value
    : null
}

function mixed({ numerator: n, denominator: d }: Fraction) {
  const whole = n / d
  const left = n % d
  if (!left) return String(whole)
  return (whole ? whole + " " : "") + left + "/" + d
}

export function scale(
  text: string,
  from: Fraction,
  to: Fraction,
  lang: string
) {
  if (text.length > 10000) return { error: "limit" } as const
  const factor = divideFractions(to, from)
  const rows: { amount: string; ingredient: string }[] = []
  for (const [i, line] of text.split(/\r\n?|\n/).entries()) {
    const trimmed = line.trim()
    if (!trimmed) continue
    if (rows.length >= 100) return { error: "limit" } as const
    const match =
      /^(\S+(?:\s+(?:\p{Nd}+[/／⁄∕]\p{Nd}+|[¼½¾⅐-⅞]))?)\s+(.+)$/u.exec(trimmed)
    const raw = match?.[1] ?? ""
    if (raw.length > numberLimit) return { error: "limit" } as const
    const value = quantity(raw, lang)
    const ingredient = match?.[2] ?? ""
    if (
      !value ||
      !/^\p{L}/u.test(ingredient) ||
      /^(?:to|or|à|a|bis|até|至|到|до|do|tot|til|till|إلى|ถึง|đến|से|hingga|sampai|עד|ile|から|에서)\s+\p{N}/iu.test(
        ingredient
      )
    ) {
      return { error: "line", line: i + 1 } as const
    }
    rows.push({ amount: mixed(multiplyFractions(value, factor)), ingredient })
  }
  return { factor: mixed(factor), rows }
}
