import {
  divideFractions,
  multiplyFractions,
  parseFraction,
  type Fraction,
} from "@workspace/fraction-math"

export const numberLimit = 30
const range =
  /^(?:to|or|o|ou|oder|of|eller|lub|или|à|a|bis|até|至|到|或|до|do|tot|til|till|إلى|أو|ถึง|หรือ|đến|hoặc|से|या|hingga|sampai|atau|עד|או|ile|veya|から|または|에서|또는)\s*\p{N}/iu

export function quantity(text: string, lang: string) {
  if (text.length > numberLimit || /[-−－]/u.test(text)) return null
  // Separate the whole part before expanding 1½ into 1 1/2.
  const normalized = text
    .trim()
    .replace(/[¼½¾⅐-⅞]$/u, (d) => " " + d.normalize("NFKC"))
  // A dot may group thousands in a pasted quantity such as German 1.000 g.
  if (
    /^\+?[1-9]\d{0,2}\.\d{3}$/.test(normalized.normalize("NFKC")) &&
    new Intl.NumberFormat(lang)
      .formatToParts(10000)
      .some((p) => p.type === "group" && p.value === ".")
  )
    return null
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
    if (!match) return { error: "line", line: i + 1 } as const
    const raw = match[1]!
    if (raw.length > numberLimit) return { error: "limit" } as const
    const value = quantity(raw, lang)
    const ingredient = match[2]!
    if (!value || !/^\p{L}/u.test(ingredient) || range.test(ingredient))
      return { error: "line", line: i + 1 } as const
    rows.push({ amount: mixed(multiplyFractions(value, factor)), ingredient })
  }
  return { factor: mixed(factor), rows }
}
