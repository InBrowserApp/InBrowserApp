import { parseDecimalText } from "@workspace/localized-number"
import Decimal from "decimal.js"
import { pnorm } from "lib-r-math.js"

export const example = { a: "5\n7\n8\n9\n10", b: "1\n2\n3\n4\n6" }

export function read(text: string, lang: string) {
  const tokens = text.trim().matchAll(/[^ \t\r\n;；؛　]+/g)
  const values: Decimal[] = []
  for (const [token] of tokens) {
    if (values.length === 5000) return { error: "size" as const }
    const n = parseDecimalText(
      token.replace(/[０-９．，＋－]/g, (c) => c.normalize("NFKC")),
      lang,
      { allowGrouping: false }
    )
    if (n.kind !== "valid" || /[eE]/.test(n.value))
      return { error: "invalid" as const, index: values.length + 1 }
    values.push(new Decimal(n.value))
  }
  if (!values.length) return {}
  if (values.length < 2) return { error: "size" as const }
  return { values }
}

// Count subsets by size and doubled rank sum. Midranks stay integral,
// and even C(40, 20) fits exactly in a JavaScript number.
function exact(ranks: number[], a: number, observed: number) {
  const max = ranks.length * (ranks.length + 1)
  const counts = Array.from({ length: a + 1 }, () => new Float64Array(max + 1))
  counts[0]![0] = 1
  for (const [i, rank] of ranks.entries()) {
    for (let k = Math.min(i + 1, a); k > 0; k--) {
      const row = counts[k]!,
        prev = counts[k - 1]!
      for (let s = rank; s <= max; s++) row[s] = row[s]! + prev[s - rank]!
    }
  }
  let total = 0,
    lower = 0,
    upper = 0
  for (const [s, count] of counts[a]!.entries()) {
    total += count
    if (s <= observed) lower += count
    if (s >= observed) upper += count
  }
  return { less: lower / total, greater: upper / total }
}

export function compare(a: Decimal[], b: Decimal[]) {
  const n = a.length + b.length
  const pairs = a.length * b.length
  const data = [...a, ...b]
    .map((value, i) => ({ value, inA: i < a.length }))
    .sort((x, y) => x.value.cmp(y.value))
  const ranks: number[] = []
  let sum = 0,
    tieCorrection = 0
  for (let i = 0; i < n;) {
    let j = i + 1
    while (j < n && data[j]!.value.eq(data[i]!.value)) j++
    const t = j - i
    if (t === n) return
    tieCorrection += t ** 3 - t
    const rank = i + 1 + j
    for (; i < j; i++) {
      ranks.push(rank)
      if (data[i]!.inA) sum += rank
    }
  }
  const u = (sum - a.length * (a.length + 1)) / 2
  const delta = u - pairs / 2
  const sd = Math.sqrt((pairs / 12) * (n + 1 - tieCorrection / (n * (n - 1))))
  const approximate = n > 40
  const { less, greater } = approximate
    ? { less: pnorm((delta + 0.5) / sd), greater: pnorm((0.5 - delta) / sd) }
    : exact(ranks, a.length, sum)
  return {
    u,
    other: pairs - u,
    effect: (2 * delta) / pairs,
    less,
    greater,
    p: Math.min(1, 2 * Math.min(less, greater)),
    approximate,
  }
}
