import { parsePairs } from "@workspace/localized-number/pairs"
import Decimal from "decimal.js"
import { pnorm } from "lib-r-math.js"

export const example =
  "68\t72\n74\t76\n81\t80\n65\t70\n77\t80\n72\t73\n88\t90\n79\t79"

// Preserve ties even when subtracting 32-character numbers at opposite scales.
const D = Decimal.clone({ precision: 66 })

function exact(ranks: number[], w: number) {
  // Count sign assignments up to the smaller sum. Double midranks to
  // index half steps exactly. At n <= 50 all counts are safe integers.
  const counts = new Float64Array(2 * w + 1)
  counts[0] = 1
  for (const rank of ranks) {
    for (let i = 2 * w; i >= 2 * rank; i--)
      counts[i] = counts[i]! + counts[i - 2 * rank]!
  }
  const tail = counts.reduce((a, b) => a + b)
  return Math.min(1, (2 * tail) / 2 ** ranks.length)
}

export function analyze(text: string, lang: string) {
  const parsed = parsePairs(text, lang)
  if (parsed.error) return parsed
  const changes = parsed.pairs
    .map(([a, b]) => new D(b).minus(a))
    .filter((d) => !d.isZero())
    .map((d) => ({ magnitude: d.abs(), positive: d.isPositive() }))
    .sort((a, b) => a.magnitude.cmp(b.magnitude))
  const used = changes.length
  if (!used) return { error: "zero" } as const
  const ranks: number[] = []
  let positive = 0
  let negative = 0
  for (let i = 0; i < used;) {
    let end = i + 1
    while (end < used && changes[end]!.magnitude.eq(changes[i]!.magnitude))
      end++
    const rank = (i + 1 + end) / 2
    for (; i < end; i++) {
      ranks.push(rank)
      if (changes[i]!.positive) positive += rank
      else negative += rank
    }
  }
  const pairs = parsed.pairs.length
  const w = Math.min(positive, negative)
  const method = used <= 50 ? "exact" : "approx"
  // Under random signs each rank contributes r²/4 to the variance of W+.
  const p =
    method === "exact"
      ? exact(ranks, w)
      : 2 *
        pnorm(
          Math.min(0, 1 - Math.abs(positive - negative)) /
            Math.sqrt(ranks.reduce((sum, r) => sum + r * r, 0))
        )
  return {
    pairs,
    used,
    zeros: pairs - used,
    positive,
    negative,
    w,
    p,
    method,
  } as const
}
