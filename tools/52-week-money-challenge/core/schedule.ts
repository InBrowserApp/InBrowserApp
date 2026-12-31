import { parseDecimalText } from "@workspace/localized-number"

export function stepCents(text: string, lang: string) {
  const parsed = parseDecimalText(
    text.replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
    lang,
    { allowGrouping: false }
  )
  if (parsed.kind !== "valid" || !/^\d+(?:\.\d{0,2})?$/.test(parsed.value))
    return
  const cents = Math.round(Number(parsed.value) * 100)
  return cents >= 1 && cents <= 10_000_000 ? cents : undefined
}

// Native date inputs provide a calendar date. Keep it in UTC across DST changes.
export function schedule(step: number, reverse: boolean, start: string) {
  const first = Date.parse(start)
  let total = 0
  return Array.from({ length: 52 }, (_, i) => {
    const amount = step * (reverse ? 52 - i : i + 1)
    total += amount
    return {
      week: i + 1,
      date: start ? first + i * 7 * 86400000 : undefined,
      amount,
      total,
    }
  })
}
