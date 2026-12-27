import { parseColumns } from "@workspace/localized-number/columns"
import Decimal from "decimal.js"
import { pchisq } from "lib-r-math.js"

export const example = "1\t3\t5\n2\t4\t6\n2\t5\t7\n3\t5\t8\n4\t6\t9"

export function analyze(text: string, lang: string) {
  const data = parseColumns(text, lang)
  if (data.error) return data
  const { columns, n } = data
  const pooled = columns
    .flatMap((values, group) =>
      values.map((value) => ({ value: new Decimal(value), group }))
    )
    .sort((a, b) => a.value.cmp(b.value))
  const sums = columns.map(() => 0)
  let ties = 0
  for (let i = 0; i < n;) {
    let end = i + 1
    while (end < n && pooled[i]!.value.eq(pooled[end]!.value)) end++
    const size = end - i
    if (size === n) return { error: "constant" } as const
    ties += size ** 3 - size
    const rank = (i + 1 + end) / 2
    for (; i < end; i++) sums[pooled[i]!.group]! += rank
  }
  // Center rank sums before squaring so equal mean ranks give H = 0 exactly.
  let spread = 0
  const summary = columns.map(({ length: count }, index) => {
    const sum = sums[index]!
    spread += (sum - (count * (n + 1)) / 2) ** 2 / count
    return { count, mean: sum / count, sum }
  })
  const h = (12 * (n - 1) * spread) / (n ** 3 - n - ties)
  const df = columns.length - 1
  const p = pchisq(h, df, undefined, false)
  return { summary, h, df, p, small: summary.some((group) => group.count < 5) }
}
