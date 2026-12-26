import { parseDecimalText } from "@workspace/localized-number"

export type Holding = {
  id: number
  name: string
  value: string
  target: string
}

const full = 10_000n // 100% in basis points

export function calculate(rows: Holding[], cash: string, lang: string) {
  const invalid = new Set<string>()
  let missing = false
  function read(raw: string, key: string, percent = false) {
    let text = raw
      .replace(/\p{Bidi_Control}/gu, "")
      .trim()
      .replace(/[０-９．，％]/g, (c) => c.normalize("NFKC"))
    if (!text) {
      if (key !== "cash") missing = true
      return 0n
    }
    if (percent) text = text.replace(/^[%٪]|[%٪]$/, "")
    const parsed = parseDecimalText(text, lang)
    if (
      parsed.kind === "valid" &&
      /^\d{1,12}(?:\.\d{0,2})?$/.test(parsed.value)
    ) {
      const units = BigInt(Math.round(Number(parsed.value) * 100))
      if (!percent || units <= full) return units
    }
    invalid.add(key)
    return 0n
  }

  const deposit = read(cash, "cash")
  let current = 0n
  let weight = 0n
  const holdings = rows.map((row) => {
    const value = read(row.value, "value" + row.id)
    const target = read(row.target, "target" + row.id, true)
    current += value
    weight += target
    return { value, target }
  })
  const total = current + deposit
  const error = invalid.size
    ? "invalid"
    : missing
      ? "missing"
      : weight !== full
        ? "sumError"
        : total === 0n
          ? "zero"
          : undefined
  if (error) return { invalid, weight, error } as const

  // Assign leftover cents to the largest remainders. Stable sorting breaks
  // ties in input order without reordering the displayed holdings.
  let remaining = total
  const plan = holdings.map(({ value, target }) => {
    const product = total * target
    const goal = product / full
    remaining -= goal
    return { value, target, goal, remainder: Number(product % full) }
  })
  for (const item of [...plan].sort((a, b) => b.remainder - a.remainder)) {
    if (!remaining) break
    item.goal++
    remaining--
  }
  return { invalid, weight, result: { current, total, plan } }
}
