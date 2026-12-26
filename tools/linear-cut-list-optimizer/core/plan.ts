import { parseDecimalText } from "@workspace/localized-number"

export const blank = { stock: "", kerf: "", parts: "" }
export const example = {
  stock: "2400",
  kerf: "3",
  parts: "1500 × 2\n897 × 2\n700 × 3",
}
export type Draft = typeof blank
type Pattern = { cuts: number[]; remaining: number; repeat: number }

function pack(lengths: number[], stock: number, kerf: number) {
  const bars: Pattern[] = []
  let loss = 0
  for (const length of lengths.sort((a, b) => b - a)) {
    let best: Pattern | undefined
    for (const bar of bars) {
      if (bar.remaining >= length && (!best || bar.remaining < best.remaining))
        best = bar
    }
    if (!best) {
      best = { cuts: [], remaining: stock, repeat: 1 }
      bars.push(best)
    }
    best.cuts.push(length)
    // The blade can cross the end, but only material still present is lost.
    const removed = Math.min(kerf, best.remaining - length)
    loss += removed
    best.remaining -= length + removed
  }
  const groups = new Map<string, Pattern>()
  let remaining = 0
  for (const bar of bars) {
    remaining += bar.remaining
    const key = bar.cuts.join(",")
    const same = groups.get(key)
    if (same) same.repeat++
    else groups.set(key, bar)
  }
  return {
    stock,
    kerf,
    pieces: lengths.length,
    needed: bars.length,
    remaining,
    loss,
    patterns: [...groups.values()],
  }
}

export function planCuts(draft: Draft, lang: string) {
  function parse(raw: string, quantity = false) {
    const parsed = parseDecimalText(
      raw.trim().replace(/[０-９．，]/g, (c) => c.normalize("NFKC")),
      lang === "th" ? "th-u-nu-thai" : lang,
      { allowGrouping: false }
    )
    if (parsed.kind !== "valid") return NaN
    if (quantity) return /^\d+$/.test(parsed.value) ? Number(parsed.value) : NaN
    // Work in integer thousandths so exact end fits stay exact.
    return /^\d{1,6}(?:\.\d{0,3})?$/.test(parsed.value)
      ? Math.round(Number(parsed.value) * 1000)
      : NaN
  }
  if (!draft.stock.trim()) return { error: "empty" as const }
  const stock = parse(draft.stock)
  if (!stock) return { error: "invalidStock" as const }
  const kerf = draft.kerf.trim() ? parse(draft.kerf) : 0
  if (!(kerf >= 0 && kerf < stock)) return { error: "invalidKerf" as const }
  const lengths: number[] = []
  for (const [index, line] of draft.parts.split(/\r?\n/).entries()) {
    if (!line.trim()) continue
    const [raw, count, extra] = line.split(/[xX×*\t]/)
    const length = parse(raw!)
    const qty = count === undefined ? 1 : parse(count, true)
    const row = index + 1
    if (extra !== undefined || !length || !qty)
      return { error: "invalidRow" as const, row }
    if (length > stock) return { error: "oversize" as const, row }
    if (lengths.length + qty > 500) return { error: "limit" as const }
    for (let i = 0; i < qty; i++) lengths.push(length)
  }
  if (!lengths.length) return { error: "empty" as const }
  return { plan: pack(lengths, stock, kerf) }
}
