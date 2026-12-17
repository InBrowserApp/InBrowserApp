import { parseDecimalText } from "@workspace/localized-number"

export function cents(raw: string, lang: string) {
  const text = raw.trim()
  if (!text) return null
  if (text.length > 32) return "invalid"
  const parsed = parseDecimalText(text, lang, { allowGrouping: false })
  if (
    parsed.kind !== "valid" ||
    !/^\+?\d{1,10}(?:\.\d{0,2})?$/.test(parsed.value)
  )
    return "invalid"
  const [units, part = ""] = parsed.value.split(".")
  return Number(units) * 100 + Number(part.padEnd(2, "0"))
}

export function settle(paid: number[]) {
  const total = paid.reduce((sum, n) => sum + n, 0)
  const base = Math.floor(total / paid.length)
  const shares = paid.map((_, i) => base + Number(i < total % paid.length))
  const balances = paid.map((amount, i) => ({
    index: i,
    balance: amount - shares[i]!,
  }))
  const debtors = balances
    .filter((p) => p.balance < 0)
    .sort((a, b) => a.balance - b.balance)
  const creditors = balances
    .filter((p) => p.balance > 0)
    .sort((a, b) => b.balance - a.balance)
  const transfers: { from: number; to: number; amount: number }[] = []
  let next = 0
  for (const debtor of debtors) {
    while (debtor.balance < 0) {
      const creditor = creditors[next]!
      const amount = Math.min(-debtor.balance, creditor.balance)
      transfers.push({ from: debtor.index, to: creditor.index, amount })
      debtor.balance += amount
      creditor.balance -= amount
      if (!creditor.balance) next++
    }
  }
  return { total, shares, transfers }
}

export function participant(name: string, fallback: string) {
  return (
    name
      .replace(/[\p{Bidi_Control}\u200B\u2060\uFEFF]/gu, "")
      .replace(/\s+/g, " ")
      .trim()
      .normalize() || fallback
  )
}

export function instruction(
  template: string,
  from: string,
  to: string,
  amount: string
) {
  const fields: Record<string, string> = { from, to, amount }
  return template.replace(
    /\{(from|to|amount)\}/g,
    (_, key: string) => "\u2068" + fields[key] + "\u2069"
  )
}
