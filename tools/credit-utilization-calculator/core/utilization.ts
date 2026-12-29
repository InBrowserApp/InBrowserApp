import { parseDecimalText } from "@workspace/localized-number"
import { parseDecimal } from "@tool/bill-splitter/split"

export type Card = { balance: string; limit: string }
export const blank: Card = { balance: "", limit: "" }
export const example = [
  { balance: "400", limit: "500" },
  { balance: "100", limit: "1500" },
]

export function calculate(cards: Card[], target: string, lang: string) {
  function read(raw: string, allowGrouping = true) {
    if (raw.length > 48) return null
    const text = raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC"))
    const parsed = parseDecimalText(text, lang, {
      allowGrouping: allowGrouping && !/^[0٠०๐]/u.test(text),
    })
    return parsed.kind === "valid" ? parseDecimal(parsed.value, 2) : null
  }
  const rows = cards.map((card) => ({
    balance: read(card.balance),
    limit: read(card.limit) || null,
  }))
  const rate = read(target, false)
  const targetError = !!target.trim() && (rate === null || rate > 10000n)
  let balance = 0n
  let limit = 0n
  for (const row of rows) {
    if (row.balance === null || !row.limit) return { rows, targetError }
    balance += row.balance
    limit += row.limit
  }
  // Floor the permitted balance to cents so the exact ratio meets the target.
  const allowed = rate === null || targetError ? null : (limit * rate) / 10000n
  const payment =
    allowed === null ? null : balance > allowed ? balance - allowed : 0n
  return {
    rows,
    targetError,
    total: { balance, limit, payment, rate: targetError ? null : rate },
  }
}
